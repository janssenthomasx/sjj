/**
 * Module: module_9511
 * Original ID: 9511
 */

(t, r, e) => {

    "use strict";
    Object.defineProperty(r, "__esModule", {

        value: !0
    }),
r.TextureLoader = r.LoaderResource = r.Loader = r.AppLoaderPlugin = void 0;
var n = e(9521),
i = e(4777),
o = e(2549),
a = function() {
};
r.TextureLoader = a,
a.use = function(t, r) {

    t.data  &&  t.type   == =  n.Resource.TYPE.IMAGE  &&  (t.texture = o.Texture.fromLoader(t.data, t.url, t.name)),
    r()
};
var s = function(t) {

    function r(e, n) {

        var o = this;
        t.call(this, e, n),
        i.EventEmitter.call(this);
        for (var a = 0; a < r._plugins.length; ++a) {

            var s = r._plugins[a],
            u = s.pre,
            l = s.use;
            u  &&  this.pre(u),
            l  &&  this.use(l)
        }
    this.onStart.add((function(t) {

        return o.emit("start", t)
    })),
this.onProgress.add((function(t, r) {

    return o.emit("progress", t, r)
})),
this.onError.add((function(t, r, e) {

    return o.emit("error", t, r, e)
})),
this.onLoad.add((function(t, r) {

    return o.emit("load", t, r)
})),
this.onComplete.add((function(t, r) {

    return o.emit("complete", t, r)
})),
this._protected = !1
}
t  &&  (r.__proto__ = t),
r.prototype = Object.create(t  &&  t.prototype),
r.prototype.constructor = r;
var e = {

    shared: {

        configurable: !0
    }
};
return r.prototype.destroy = function() {

    this._protected  ||  (this.removeAllListeners(), this.reset())
},
e.shared.get = function() {

    var t = r._shared;
    return t  ||  ((t = new r)._protected = !0, r._shared = t),
    t
},
Object.defineProperties(r, e),
r
}(n.Loader);
r.Loader = s,
Object.assign(s.prototype, i.EventEmitter.prototype),
s._plugins = [],
s.registerPlugin = function(t) {

    return s._plugins.push(t),
    t.add  &&  t.add(),
    s
},
s.registerPlugin({

    use: n.middleware.parsing
}),
s.registerPlugin(a);
var u = function() {
};
r.AppLoaderPlugin = u,
u.init = function(t) {

    t = Object.assign({

        sharedLoader: !1
    }, t),
this.loader = t.sharedLoader ? s.shared : new s
},
u.destroy = function() {

    this.loader  &&  (this.loader.destroy(), this.loader = null)
};
var l = n.Resource;
r.LoaderResource = l
}
