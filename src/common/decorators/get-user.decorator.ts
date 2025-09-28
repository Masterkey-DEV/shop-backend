import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const GetUser = createParamDecorator(
  (data: keyof any, context: ExecutionContext) => {
    const { user } = context.switchToHttp().getRequest();
    const { userId } = user;
    console.log('el user id del que paso es', user);
    return userId;
  },
);
