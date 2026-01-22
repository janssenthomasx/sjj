/**
 * Module: Storage
 * Original ID: 974568
 * Exports: Storage
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Storage = void 0;
var o = i(n(684190)),
a = i(n(999944));
t.Storage = function() {

    return (0, a.default)((function e() {

        (0, o.default)(this, e), this._redoData = void 0, this._undoData = void 0, this._proxyObjectsMap = void 0, this._rooms = void 0, this._redoData = void 0, this._undoData = void 0, this._proxyObjectsMap = void 0
    }), [{

        key: "redoData",
        get: function() {

            return this._redoData
        },
    set: function(e) {

        this._redoData = e
    }
}, {

key: "undoData",
get: function() {

    return this._undoData
},
set: function(e) {

    this._undoData = e
}
}, {

key: "proxyObjectsMap",
get: function() {

    return this._proxyObjectsMap
},
set: function(e) {

    this._proxyObjectsMap = e
}
}, {

key: "rooms",
get: function() {

    return this._rooms
},
set: function(e) {

    this._rooms = e
}
}])
}()
}
