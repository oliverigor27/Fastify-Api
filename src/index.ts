import Fastify from 'fastify';
import healthCheckRoute from "./health-check.js"

const fastify = Fastify({
    logger: true
});

fastify.register(healthCheckRoute);

fastify.listen({ port: 3000 }, (err, address) => {
    if(err)
    {
        fastify.log.error(err);
        process.exit;
    }
});
