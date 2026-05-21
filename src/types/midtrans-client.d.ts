declare module 'midtrans-client' {
  export class Snap {
    constructor(options: {
      isProduction: boolean;
      serverKey: string;
      clientKey: string;
    });
    createTransaction(parameter: any): Promise<{
      token: string;
      redirect_url: string;
    }>;
  }

  export class CoreApi {
    constructor(options: {
      isProduction: boolean;
      serverKey: string;
      clientKey: string;
    });
    transaction: {
      status(orderId: string): Promise<{
        transaction_status: string;
        order_id: string;
        gross_amount: string;
        [key: string]: any;
      }>;
    };
  }

  const Midtrans: {
    Snap: typeof Snap;
    CoreApi: typeof CoreApi;
  };
  
  export default Midtrans;
}
