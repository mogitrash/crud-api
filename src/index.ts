import { app } from './app.js';

app.listen({ port: Number(process.env.PORT) }, (err, address) => {
  if (err) {
    process.exit(1);
  }
});
