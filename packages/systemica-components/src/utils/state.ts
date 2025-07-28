export interface IStateService{

  _reviver?: (...args: any[]) => any;
  state: any;

}

export class QueryParamStateService implements IStateService {

  _reviver = (value) => {

    //Revive Dates
    if ('string' === typeof value && /^\d{4}-[01]\d-[0-3]\dT[012]\d(?::[0-6]\d){2}\.\d{3}Z$/.test(value)) {
      var date = new Date(value);
      if (+date === +date) {
        return date;
      }

      //Revive Integers
    } else if ('string' === typeof value && /^[0-9]+$/.test(value)) {
      return +value;
    }
    return value;
  }

  get state() {

    const params = new URLSearchParams(window.location.search);

    let state = {};

    params.forEach((value, key) => {

      if (key.indexOf('[]') !== -1) {
        key = key.replace('[]', '');

        state[key] = state[key] ? [...state[key], this._reviver(value)] : [this._reviver(value)];

      } else {
        state[key] = this._reviver(value);
      }

    });

    return state;
  }

  set state(state: {[key: string]: any}) {
    const searchParams = new URLSearchParams(window.location.search);
    Object.entries(state).forEach(([key, value]) => {
      if (value === undefined || value === null) {
        searchParams.delete(key)
        return;
      }
      if (value instanceof Date) {
        searchParams.set(key, value.toISOString());
      } else if(Array.isArray(value)) {

        if (searchParams.has(`${key}[]`)) {
          searchParams.delete(`${key}[]`);
        }

        value.forEach((v) => {

          searchParams.append(`${key}[]`, v.toString());

        })
      }
      else {
        searchParams.set(key, value.toString());
      }
    })

    history.replaceState(null, null, `${window.location.pathname}?${searchParams.toString()}`);
  }
}

export const Store: IStateService = new QueryParamStateService();

