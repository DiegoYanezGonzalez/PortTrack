const express = require('express');
const client = require('prom-client');

const app = express();
const register = new client.Registry();

// Métricas de ejemplo
const httpRequestDuration = new client.Histogram({
  name: 'http_server_requests_seconds',
  help: 'HTTP request duration in seconds',
  labelNames: ['method', 'route', 'status'],
  buckets: [0.05, 0.1, 0.2, 0.3, 0.5, 1, 2]
});
register.registerMetric(httpRequestDuration);
client.collectDefaultMetrics({ register });

function timingMiddleware(req, res, next) {
  const end = httpRequestDuration.startTimer({ method: req.method, route: req.path });
  res.on('finish', () => end({ status: res.statusCode }));
  next();
}
app.use(timingMiddleware);

app.get('/', (req, res) => res.json({ ok: true, service: 'ms-buques' }));
app.get('/health/live', (req, res) => res.send('OK'));
app.get('/health/ready', (req, res) => res.send('READY'));
app.get('/metrics', async (req, res) => {
  res.set('Content-Type', register.contentType);
  res.end(await register.metrics());
});

const port = process.env.PORT || 8080;
app.listen(port, () => console.log(`ms-buques listening on ${port}`));
