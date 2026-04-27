import '@adonisjs/core/types/http'

type ParamValue = string | number | bigint | boolean

export type ScannedRoutes = {
  ALL: {
    'home': { paramsTuple?: []; params?: {} }
    'register': { paramsTuple?: []; params?: {} }
    'auth.register': { paramsTuple?: []; params?: {} }
    'login': { paramsTuple?: []; params?: {} }
    'auth.login': { paramsTuple?: []; params?: {} }
    'logout': { paramsTuple?: []; params?: {} }
    'dashboard': { paramsTuple?: []; params?: {} }
    'transactions.index': { paramsTuple?: []; params?: {} }
    'transactions.create': { paramsTuple?: []; params?: {} }
    'transactions.store': { paramsTuple?: []; params?: {} }
    'transactions.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'transactions.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'transactions.delete': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'borrower_dashboard.index': { paramsTuple?: []; params?: {} }
    'lender_dashboard.index': { paramsTuple?: []; params?: {} }
    'loans.create': { paramsTuple?: []; params?: {} }
    'loans.store': { paramsTuple?: []; params?: {} }
    'repayments.store': { paramsTuple?: []; params?: {} }
    'password.forgot': { paramsTuple?: []; params?: {} }
    'passwords.send_reset_link': { paramsTuple?: []; params?: {} }
    'password.reset.form': { paramsTuple: [ParamValue]; params: {'token': ParamValue} }
    'passwords.reset_password': { paramsTuple: [ParamValue]; params: {'token': ParamValue} }
  }
  GET: {
    'home': { paramsTuple?: []; params?: {} }
    'register': { paramsTuple?: []; params?: {} }
    'login': { paramsTuple?: []; params?: {} }
    'dashboard': { paramsTuple?: []; params?: {} }
    'transactions.index': { paramsTuple?: []; params?: {} }
    'transactions.create': { paramsTuple?: []; params?: {} }
    'transactions.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'borrower_dashboard.index': { paramsTuple?: []; params?: {} }
    'lender_dashboard.index': { paramsTuple?: []; params?: {} }
    'loans.create': { paramsTuple?: []; params?: {} }
    'password.forgot': { paramsTuple?: []; params?: {} }
    'password.reset.form': { paramsTuple: [ParamValue]; params: {'token': ParamValue} }
  }
  HEAD: {
    'home': { paramsTuple?: []; params?: {} }
    'register': { paramsTuple?: []; params?: {} }
    'login': { paramsTuple?: []; params?: {} }
    'dashboard': { paramsTuple?: []; params?: {} }
    'transactions.index': { paramsTuple?: []; params?: {} }
    'transactions.create': { paramsTuple?: []; params?: {} }
    'transactions.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'borrower_dashboard.index': { paramsTuple?: []; params?: {} }
    'lender_dashboard.index': { paramsTuple?: []; params?: {} }
    'loans.create': { paramsTuple?: []; params?: {} }
    'password.forgot': { paramsTuple?: []; params?: {} }
    'password.reset.form': { paramsTuple: [ParamValue]; params: {'token': ParamValue} }
  }
  POST: {
    'auth.register': { paramsTuple?: []; params?: {} }
    'auth.login': { paramsTuple?: []; params?: {} }
    'logout': { paramsTuple?: []; params?: {} }
    'transactions.store': { paramsTuple?: []; params?: {} }
    'transactions.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'transactions.delete': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'loans.store': { paramsTuple?: []; params?: {} }
    'repayments.store': { paramsTuple?: []; params?: {} }
    'passwords.send_reset_link': { paramsTuple?: []; params?: {} }
    'passwords.reset_password': { paramsTuple: [ParamValue]; params: {'token': ParamValue} }
  }
}
declare module '@adonisjs/core/types/http' {
  export interface RoutesList extends ScannedRoutes {}
}