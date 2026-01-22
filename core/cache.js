/**
 * Module: Cache
 * Original ID: 1121
 * Exports: Cache
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Cache = void 0;
const i = o(41861);
t.Cache = class {

    constructor(e) {

        this.logger = log.logger(`${
            this.cacheName
        }`),
    this._name = e,
    this._cache = {
    }
}
get cacheName() {

    return this._name  ||  "HSCore.Cache"
}
add(e) {

    const t = e  &&  e.id;
    t  &&  (this._cache[t]  &&  DEBUG  &&  i.Logger.console.warn(`${
        this.cacheName
    } duplicate entity: ${
    e.tag  ||  e.id
}`), this._cache[t] = e)
}
getAll() {

    return this._cache
}
clear() {

    this._cache = {
    }
}
}
}
