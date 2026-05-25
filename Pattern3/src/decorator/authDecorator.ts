export function AuthDecorator(
  target: any,
  propertyKey: string,
  descriptor: PropertyDescriptor
) {

  const originalMethod = descriptor.value;

  descriptor.value = function (...args: any[]) {

    const isAuthenticated = true;

    if (!isAuthenticated) {
      console.log("Access Denied");
      return;
    }

    console.log("Authentication Successful");

    return originalMethod.apply(this, args);
  };

  return descriptor;
}