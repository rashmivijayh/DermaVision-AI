const express = require('express');
const router = express.Router();
const multer = require('multer');
const axios = require('axios');
const path = require('path');
const fs = require('fs');
const util = require('util');
const FormData = require('form-data');
const { spawn } = require('child_process');

const unlinkFile = util.promisify(fs.unlink);

// ----------------------------------------------------
// MULTER CONFIGURATION
// ----------------------------------------------------

const upload = multer({
  dest: path.join(__dirname, '../uploads/'),
  limits: {
    fileSize: 10 * 1024 * 1024
  }
});

const uploadMiddleware = (req, res, next) => {
  upload.single('file')(req, res, (err) => {
    if (err) {
      console.error('Multer error:', err);

      return res.status(400).json({
        success: false,
        error: err.message
      });
    }

    next();
  });
};

// ----------------------------------------------------
// PYTHON PROCESS
// ----------------------------------------------------

let pythonProcess = null;

// ----------------------------------------------------
// CHECK PYTHON ML SERVICE
// ----------------------------------------------------

async function checkPythonService() {
  try {
    const response = await axios.get(
      'http://127.0.0.1:8000/health',
      {
        timeout: 2000
      }
    );

    return (
      response.data &&
      response.data.status === 'OK' &&
      response.data.model_loaded === true
    );
  } catch (error) {
    return false;
  }
}

// ----------------------------------------------------
// START PYTHON ML SERVICE
// ----------------------------------------------------

async function ensurePythonServiceRunning() {

  const alreadyRunning = await checkPythonService();

  if (alreadyRunning) {
    console.log('Python CNN service is already running.');
    return true;
  }

  if (!pythonProcess) {

    const backendPath = path.join(__dirname, '..');

    // IMPORTANT:
    // Use the environment where Keras 3.8.0
    // and TensorFlow 2.15.0 are installed.

    const pythonExe = path.join(
      backendPath,
      'modelenv',
      'Scripts',
      'python.exe'
    );

    const scriptPath = path.join(
      backendPath,
      'verify_model.py'
    );

    console.log('----------------------------------------');
    console.log('Starting Python CNN service...');
    console.log('Python:', pythonExe);
    console.log('Script:', scriptPath);
    console.log('----------------------------------------');

    // Check that Python actually exists
    if (!fs.existsSync(pythonExe)) {
      throw new Error(
        `Python executable not found: ${pythonExe}`
      );
    }

    // Check that verify_model.py exists
    if (!fs.existsSync(scriptPath)) {
      throw new Error(
        `Python script not found: ${scriptPath}`
      );
    }

    pythonProcess = spawn(
      pythonExe,
      [scriptPath],
      {
        cwd: backendPath,
        stdio: 'inherit'
      }
    );

    pythonProcess.on('error', (error) => {
      console.error(
        'Python process error:',
        error
      );

      pythonProcess = null;
    });

    pythonProcess.on('exit', (code) => {

      console.log(
        `Python CNN service stopped with code ${code}`
      );

      pythonProcess = null;
    });
  }

  // --------------------------------------------------
  // WAIT FOR PYTHON SERVICE
  // --------------------------------------------------

  const startTime = Date.now();

  while (Date.now() - startTime < 20000) {

    const running = await checkPythonService();

    if (running) {

      console.log(
        'Python CNN service is ready.'
      );

      return true;
    }

    await new Promise(resolve =>
      setTimeout(resolve, 700)
    );
  }

  throw new Error(
    'Python CNN service failed to start on port 8000'
  );
}

// ----------------------------------------------------
// CNN PREDICTION ROUTE
// POST /api/quickcheck/predict
// ----------------------------------------------------

router.post(
  '/predict',
  uploadMiddleware,
  async (req, res) => {

    let filePath = null;

    try {

      if (!req.file) {
        return res.status(400).json({
          success: false,
          error: 'No image file uploaded'
        });
      }

      filePath = req.file.path;

      console.log('');
      console.log('========================================');
      console.log('NEW CNN PREDICTION REQUEST');
      console.log('Original file:', req.file.originalname);
      console.log('MIME type:', req.file.mimetype);
      console.log('Temporary file:', filePath);
      console.log('========================================');

      await ensurePythonServiceRunning();

      const formData = new FormData();

      formData.append(
        'file',
        fs.createReadStream(filePath),
        {
          filename:
            req.file.originalname ||
            'skin_image.jpg',

          contentType:
            req.file.mimetype ||
            'image/jpeg'
        }
      );

      console.log(
        'Sending image to Python CNN service...'
      );

      const pythonResponse = await axios.post(
        'http://127.0.0.1:8000/predict',
        formData,
        {
          headers: {
            ...formData.getHeaders()
          },

          maxContentLength: Infinity,
          maxBodyLength: Infinity,

          timeout: 60000
        }
      );

      console.log('');
      console.log('========================================');
      console.log('CNN RESPONSE');
      console.log(
        JSON.stringify(
          pythonResponse.data,
          null,
          2
        )
      );
      console.log('========================================');

      if (filePath && fs.existsSync(filePath)) {
        await unlinkFile(filePath);
        filePath = null;
      }

      return res.json(
        pythonResponse.data
      );

    } catch (error) {

      console.error('');
      console.error(
        '========================================'
      );
      console.error(
        'CNN PREDICTION ERROR'
      );
      console.error(
        '========================================'
      );

      console.error(
        error.response?.data ||
        error.message
      );

      if (
        filePath &&
        fs.existsSync(filePath)
      ) {

        try {
          await unlinkFile(filePath);
        } catch (cleanupError) {
          console.error(
            'Cleanup error:',
            cleanupError.message
          );
        }
      }

      return res.status(500).json({

        success: false,

        error:
          error.response?.data?.error ||
          'CNN Prediction failed',

        details:
          error.response?.data?.details ||
          error.message
      });
    }
  }
);

// ----------------------------------------------------
// TEST ROUTE
// ----------------------------------------------------

router.get('/test', (req, res) => {

  res.json({
    success: true,
    message: 'Prediction route is working'
  });

});

module.exports = router;