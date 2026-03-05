import 'dotenv/config';
import * as Joi from 'joi';

interface EnvVars {
  PORT: number;
  PRODUCTS_MICROSERVICE_HOST: string;
  PRODUCTS_MICROSERVICE_PORT: number;
  ORDERS_MICROSERVICE_HOST: string;
  ORDERS_MICROSERVICE_PORT: number;
  // DETAILS_MICROSERVICE_HOST: string;
  // DETAILS_MICROSERVICE_PORT: number;
  NATS_URL: string;
}

const envsSchema = Joi.object({
  PORT: Joi.number().required(),
  PRODUCTS_MICROSERVICE_HOST: Joi.string().required(),
  PRODUCTS_MICROSERVICE_PORT: Joi.number().required(),
  ORDERS_MICROSERVICE_HOST: Joi.string().required(),
  ORDERS_MICROSERVICE_PORT: Joi.number().required(),
  // DETAILS_MICROSERVICE_HOST: Joi.string().required(),
  // DETAILS_MICROSERVICE_PORT: Joi.number().required(),
  NATS_URL: Joi.string().required(),
})
  .unknown()
  .required();

const { error, value } = envsSchema.validate(process.env);

if (error) {
  throw new Error('Error en las variables de entorno: ' + error.message);
}

const envVars: EnvVars = value;

export const envs = {
  port: envVars.PORT,
  productsMicroserviceHost: envVars.PRODUCTS_MICROSERVICE_HOST,
  productsMicroservicePort: envVars.PRODUCTS_MICROSERVICE_PORT,
  ordersMicroserviceHost: envVars.ORDERS_MICROSERVICE_HOST,
  ordersMicroservicePort: envVars.ORDERS_MICROSERVICE_PORT,
  // detailsMicroserviceHost: envVars.DETAILS_MICROSERVICE_HOST,
  // detailsMicroservicePort: envVars.DETAILS_MICROSERVICE_PORT,
  natsUrl: envVars.NATS_URL,
};
