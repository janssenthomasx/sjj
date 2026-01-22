/**
 * Module: module_616842
 * Original ID: 616842
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    });
var n = function() {

    function e(e, t) {

        for (var n = 0; n < t.length; n++) {

            var r = t[n];
            r.enumerable = r.enumerable  ||  !1,
            r.configurable = !0,
            "value" in r  &&  (r.writable = !0),
            Object.defineProperty(e, r.key, r)
        }
}
return function(t, n, r) {

    return n  &&  e(t.prototype, n),
    r  &&  e(t, r),
    t
}
}();
var r = function() {

    function e(t, n) {

        ! function(e, t) {

            if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
        }(this, e),
    n  &&  (this._schemaAttribute = "string"  ==  typeof n ? function(e) {

        return e[n]
    } : n),
this.define(t)
}
return n(e, [{

        key: "define",
        value: function(e) {

            this.schema = e
        }
}, {

key: "getSchemaAttribute",
value: function(e, t, n) {

    return !this.isSingleSchema  &&  this._schemaAttribute(e, t, n)
}
}, {

key: "inferSchema",
value: function(e, t, n) {

    if (this.isSingleSchema) return this.schema;
    var r = this.getSchemaAttribute(e, t, n);
    return this.schema[r]
}
}, {

key: "normalizeValue",
value: function(e, t, n, r, a) {

    var i = this.inferSchema(e, t, n);
    if (!i) return e;
    var s = r(e, t, n, i, a);
    return this.isSingleSchema  ||  null  ==  s ? s : {

        id: s,
        schema: this.getSchemaAttribute(e, t, n)
    }
}
}, {

key: "denormalizeValue",
value: function(e, t) {

    if (!this.isSingleSchema  &&  !e.schema) return e;
    var n = this.isSingleSchema ? this.schema : this.schema[e.schema];
    return t(e.id  ||  e, n)
}
}, {

key: "isSingleSchema",
get: function() {

    return !this._schemaAttribute
}
}]),
e
}();
t.default = r
}
