const express = require('express');
const crypto = require('crypto');

const printHeader = require('./utils/header');
const prettyRequest = require('./utils/prettyRequest');

const app = express();
const PORT = 7021;

// The secret provided to the service (please store securely in production)
const WEBHOOK_SECRET = process.env.WEBHOOK_SECRET; // whs_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
if (!WEBHOOK_SECRET) {
  console.error('Error: WEBHOOK_SECRET environment variable is not set. You can create a webhook in Integrations & API section of your project dashboard.');
  process.exit(1);
}

const timestampKey = "t";
const versionKey = "v1";

app.use(express.json({
  verify: (req, _, buf) => {
    req.rawBody = buf.toString();
  }
}));

const verifySignature = (req, res, next) => {
  const signatureHeader = req.headers['x-topgg-signature'];
  if (!signatureHeader) {
    /**
     * If this fails, the request did not include a signature. The signature must be 
     * verified, otherwise anyone could send requests to this endpoint.
     */
    return res.status(401).send('Missing signature');
  }

  // Signature format: t={unix timestamp},v1={signature}
  const parsedSignature = signatureHeader.split(',').map(part => part.split('='));

  const sigObj = Object.fromEntries(parsedSignature);
  const timestamp = sigObj[timestampKey];
  const signature = sigObj[versionKey];

  if (!timestamp || !signature) {
    /**
     * If this fails, the request is malformed and we cannot verify it.
     * 
     * We require both a timestamp and a signature to proceed and validate the request.
     */
    return res.status(400).send('Invalid signature format');
  }

  const hmac = crypto.createHmac('sha256', WEBHOOK_SECRET);
  const digest = hmac.update(`${timestamp}.${req.rawBody}`).digest('hex');

  if (signature !== digest) {
    /**
     * If this fails, there's a few things that could've happened;
     * 1. The WEBHOOK_SECRET is incorrect
     * 2. The payload was tampered with
     * 3. The request did not originate from Top.gg
     * 
     * In any of these cases, we want to reject the request.
     */
    return res.status(403)
      .send('Invalid signature');
  }

  next();
};

// The Webhook Endpoint
app.post('/webhook', verifySignature, (req, res) => {
  const { type, data } = req.body;  
  const traceId = req.headers['x-topgg-trace'];

  prettyRequest(traceId || 'No Trace ID', type, data);

  res.status(200).send('Webhook received successfully');
});

app.listen(PORT, () => printHeader(PORT));
