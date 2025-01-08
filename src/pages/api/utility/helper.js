export default function setGlobalHeaders(req, res, next) {
  // Set the headers you want globally
  res.setHeader('k-uid', req.headers.uid);
  res.setHeader('k-version', req.headers.kVersion);
  res.setHeader('k-APPId', 'merchant');
  res.setHeader('k-os', 'YourCustomValue');
  res.setHeader('k-dt', 'YourCustomValue');
  next();
}
