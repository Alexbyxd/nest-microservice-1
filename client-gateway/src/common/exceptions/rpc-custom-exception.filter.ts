import {
  Catch,
  ExceptionFilter,
  ArgumentsHost,
  HttpStatus,
} from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';

@Catch(RpcException)
export class RpcCustomExceptionFilter implements ExceptionFilter {
  catch(exception: RpcException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();

    const rpcError = exception.getError();

    if (
      typeof rpcError === 'object' &&
      'status' in rpcError &&
      'message' in rpcError &&
      typeof rpcError.status === 'number'
    ) {
      const status = isNaN(rpcError.status) ? 400 : rpcError.status;
      return response.status(status).json(rpcError);
    }

    const fallbackError = {
      message:
        typeof rpcError === 'object' && 'message' in rpcError
          ? rpcError.message
          : rpcError,
      status: HttpStatus.BAD_REQUEST,
    };
    return response.status(HttpStatus.BAD_REQUEST).json(fallbackError);
  }
}
