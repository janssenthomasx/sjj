/**
 * Module: module_281
 * Original ID: 281
 */

function(t, e, n) {

    "use strict";
    Object.defineProperty(e, "__esModule", {

        value: !0
    }),
e.StorageTypes = void 0;
var o,
r = n(402);
! function(t) {

    t.localStorage = "localStorage",
    t.sessionStorage = "sessionStorage",
    t.localforageStorage = "localforageStorage"
}(o = e.StorageTypes  ||  (e.StorageTypes = {
}));
var i = function() {

    function t(t) {

        this.baseStorage = r.createInstance({

            name: t.name  ||  "sjj"
        })
}
return t.prototype.setItem = function(t, e, n) {

    return this.baseStorage.setItem(t, e, n)
},
t.prototype.getItem = function(t, e) {

    return this.baseStorage.getItem(t, e)
},
t.prototype.removeItem = function(t, e) {

    return this.baseStorage.removeItem(t, e)
},
t.prototype.keys = function(t) {

    return this.baseStorage.keys().then((function(e) {

        return t  &&  t(e), e
    }))
},
t
}(),
a = function() {

    function t(t) {

        this.baseStorage = t
    }
return t.prototype.setItem = function(t, e, n) {

    try {

        return e = JSON.stringify(e),
        this.baseStorage.setItem(t, e),
        n  &&  n(),
        Promise.resolve()
    } catch (t) {

    return Promise.reject(t)
}
},
t.prototype.getItem = function(t, e) {

    try {

        var n = this.baseStorage.getItem(t),
        o = n  &&  JSON.parse(n);
        return e  &&  e(o),
        Promise.resolve(o)
    } catch (t) {

    return Promise.reject(t)
}
},
t.prototype.removeItem = function(t, e) {

    try {

        return this.baseStorage.removeItem(t),
        e  &&  e(),
        Promise.resolve()
    } catch (t) {

    return Promise.reject(t)
}
},
t.prototype.keys = function(t) {

    try {

        for (var e = [], n = 0; n < this.baseStorage.length; n++) {

            var o = this.baseStorage.key(n);
            o  &&  e.push(o)
        }
    return t  &&  t(e),
    Promise.resolve(e)
} catch (t) {

return Promise.reject()
}
},
t
}(),
s = function() {

    function t(e, n) {

        this.storageName = e,
        this.storage = t.createInstance(n.storageType, {
        })
}
return t.createInstance = function(t, e) {

    return t   == =  o.localStorage ? new a(window.localStorage) : t   == =  o.sessionStorage ? new a(window.sessionStorage) : t   == =  o.localforageStorage ? new i({

        name: e.name  ||  "sjj"
    }) : new a(window.localStorage)
},
t.prototype.getRealKey = function(t) {

    return "".concat(this.storageName, "::").concat(t)
},
t.prototype.getRealStorage = function() {

    return this.storage
},
t.prototype.set = function(t, e, n) {

    return this.getRealStorage().setItem(this.getRealKey(t), e, n)
},
t.prototype.get = function(t, e) {

    return this.getRealStorage().getItem(this.getRealKey(t), e)
},
t.prototype.remove = function(t, e) {

    return this.getRealStorage().removeItem(this.getRealKey(t), e)
},
t.prototype.keys = function(t) {

    var e = this;
    return new Promise((function(n, o) {

        e.getRealStorage().keys((function(o) {

            o = (o = o  ||  []).filter((function(t) {

                return t.startsWith("".concat(e.storageName, "::"))
            })).map((function(t) {

            return t.replace("".concat(e.storageName, "::"), "")
        })), t  &&  t(o), n(o)
})).catch((function(t) {

o(t)
}))
}))
},
t
}(),
l = function() {

    function t(t, e) {

        this.options = e  ||  {
        };
    var n = window.location.hostname + "/" + t;
    this._storage = new s(n, {

        storageType: e.storageType
    })
}
return t.prototype.set = function(t, e, n) {

    return t ? this._storage.set(t, e, n) : Promise.reject()
},
t.prototype.get = function(t, e) {

    return this._storage.get(t, e)
},
t.prototype.clear = function(t, e) {

    return this._storage.remove(t, e)
},
t.prototype.keys = function(t) {

    return this._storage.keys(t)
},
t
}();
e.default = l
}
