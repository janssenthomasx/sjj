/**
 * Module: TailChain
 * Original ID: 791954
 * Exports: a, __extends, __assign, __rest, __decorate, __param, __metadata, __awaiter, __generator, __createBinding, __exportStar, __values, __read, __spread, __spreadArrays, __spreadArray, __await, __asyncGenerator, __asyncDelegator, __asyncValues, __makeTemplateObject, __importStar, __importDefault, __classPrivateFieldGet, __classPrivateFieldSet, DomElement, UA, EMPTY_P_REGEX, EMPTY_P_LAST_REGEX, EMPTY_P, EMPTY_FN, ListHandle, EXTRA_TAG, ListType, TOP_LEVEL_TAGS, EMPTY_TAGS, NECESSARY_ATTRS, IGNORE_TAGS, ClassType, CeilStack, TailChain
 * Dependencies: 重置, menus.justify.靠左, menus.justify.居中, menus.justify.靠右, 查看链接
 */

(e, t, n) => {

    var r,
    __extends,
    __assign;
    e = n.nmd(e);
    var __rest,
    u = n(194243);
    window,
    __rest = function() {

        return function(e) {

            var t = {
            };

        function n(r) {

            if (t[r]) return t[r].exports;
            var __extends = t[r] = {

                __extends: r,
                __param: !1,
                exports: {
                }
        };
    return e[r].call(__extends.exports, __extends, __extends.exports, n),
    __extends.__param = !0,
    __extends.exports
}
return n.__read = e,
n.__metadata = t,
n.__generator = function(e, t, r) {

    n.__assign(e, t)  ||  Object.defineProperty(e, t, {

        enumerable: !0,
        get: r
    })
},
n.r = function(e) {

    "undefined"  !=  typeof Symbol  &&  Symbol.toStringTag  &&  Object.defineProperty(e, Symbol.toStringTag, {

        value: "Module"
    }),
Object.defineProperty(e, "__esModule", {

    value: !0
})
},
n.t = function(e, t) {

    if (1 & t  &&  (e = n(e)), 8 & t) return e;
    if (4 & t  &&  "object"   == =  u(e)  &&  e  &&  e.__esModule) return e;
    var r = Object.create(null);
    if (n.r(r), Object.defineProperty(r, "default", {

        enumerable: !0,
        value: e
    }), 2 & t  &&  "string"  !=  typeof e)
for (var __extends in e) n.__generator(r, __extends, function(t) {

    return e[t]
}.bind(null, __extends));
return r
},
n.n = function(e) {

    var t = e  &&  e.__esModule ? function() {

        return e.default
    } : function() {

    return e
};
return n.__generator(t, "__rest", t),
t
},
n.__assign = function(e, t) {

    return Object.prototype.hasOwnProperty.call(e, t)
},
n.__createBinding = "",
n(n.__decorate = 141)
}([function(e, t) {

    e.exports = function(e) {

        return e  &&  e.__esModule ? e : {

            default: e
        }
}
}, function(e, t, n) {

e.exports = n(142)
}, function(e, t, n) {

"use strict";
n.r(t), n.__generator(t, "__extends", (function() {

    return __extends
})), n.__generator(t, "__assign", (function() {

return __assign
})), n.__generator(t, "__rest", (function() {

return __rest
})), n.__generator(t, "__decorate", (function() {

return __decorate
})), n.__generator(t, "__param", (function() {

return __param
})), n.__generator(t, "__metadata", (function() {

return __metadata
})), n.__generator(t, "__awaiter", (function() {

return __awaiter
})), n.__generator(t, "__generator", (function() {

return __generator
})), n.__generator(t, "__createBinding", (function() {

return __createBinding
})), n.__generator(t, "__exportStar", (function() {

return __exportStar
})), n.__generator(t, "__values", (function() {

return __values
})), n.__generator(t, "__read", (function() {

return __read
})), n.__generator(t, "__spread", (function() {

return __spread
})), n.__generator(t, "__spreadArrays", (function() {

return __spreadArrays
})), n.__generator(t, "__spreadArray", (function() {

return __spreadArray
})), n.__generator(t, "__await", (function() {

return __await
})), n.__generator(t, "__asyncGenerator", (function() {

return __asyncGenerator
})), n.__generator(t, "__asyncDelegator", (function() {

return __asyncDelegator
})), n.__generator(t, "__asyncValues", (function() {

return __asyncValues
})), n.__generator(t, "__makeTemplateObject", (function() {

return __makeTemplateObject
})), n.__generator(t, "__importStar", (function() {

return __importStar
})), n.__generator(t, "__importDefault", (function() {

return __importDefault
})), n.__generator(t, "__classPrivateFieldGet", (function() {

return __classPrivateFieldGet
})), n.__generator(t, "__classPrivateFieldSet", (function() {

return __classPrivateFieldSet
}));
/*! *****************************************************************************
Copyright (__metadata) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
var r = function(e, t) {

    return r = Object.setPrototypeOf  ||  {

        __proto__: []
    }
instanceof Array  &&  function(e, t) {

    e.__proto__ = t
}  ||  function(e, t) {

for (var n in t) Object.prototype.hasOwnProperty.call(t, n)  &&  (e[n] = t[n])
}, r(e, t)
};

function __extends(e, t) {

    if ("function"  !=  typeof t  &&  null  ! ==   t) throw new TypeError("Class extends value " + String(t) + " is not __rest constructor or null");

    function n() {

        this.constructor = e
    }
r(e, t), e.prototype = null   == =  t ? Object.create(t) : (n.prototype = t.prototype, new n)
}
var __assign = function() {

    return __assign = Object.assign  ||  function(e) {

        for (var t, n = 1, r = arguments.length; n < r; n++)
        for (var __extends in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, __extends)  &&  (e[__extends] = t[__extends]);
        return e
    }, __assign.apply(this, arguments)
};

function __rest(e, t) {

    var n = {
    };
for (var r in e) Object.prototype.hasOwnProperty.call(e, r)  &&  t.indexOf(r) < 0  &&  (n[r] = e[r]);
if (null  !=  e  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var __extends = 0;
    for (r = Object.getOwnPropertySymbols(e); __extends < r.length; __extends++) t.indexOf(r[__extends]) < 0  &&  Object.prototype.propertyIsEnumerable.call(e, r[__extends])  &&  (n[r[__extends]] = e[r[__extends]])
}
return n
}

function __decorate(e, t, n, r) {

    var __extends, __assign = arguments.length,
    __rest = __assign < 3 ? t : null   == =  r ? r = Object.getOwnPropertyDescriptor(t, n) : r;
    if ("object"   == =  ("undefined"  ==  typeof Reflect ? "undefined" : u(Reflect))  &&  "function"  ==  typeof Reflect.decorate) __rest = Reflect.decorate(e, t, n, r);
    else
    for (var __decorate = e.length - 1; __decorate  >=  0; __decorate--)(__extends = e[__decorate])  &&  (__rest = (__assign < 3 ? __extends(__rest) : __assign > 3 ? __extends(t, n, __rest) : __extends(t, n))  ||  __rest);
    return __assign > 3  &&  __rest  &&  Object.defineProperty(t, n, __rest), __rest
}

function __param(e, t) {

    return function(n, r) {

        t(n, r, e)
    }
}

function __metadata(e, t) {

    if ("object"   == =  ("undefined"  ==  typeof Reflect ? "undefined" : u(Reflect))  &&  "function"  ==  typeof Reflect.metadata) return Reflect.metadata(e, t)
}

function __awaiter(e, t, n, r) {

    return new(n  ||  (n = Promise))((function(__extends, __assign) {

        function __rest(e) {

            try {

                __decorate(r.next(e))
            } catch (e) {

            __assign(e)
        }
}

function u(e) {

    try {

        __decorate(r.throw(e))
    } catch (e) {

    __assign(e)
}
}

function __decorate(e) {

    var t;
    e.done ? __extends(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {

        e(t)
    }))).then(__rest, u)
}
__decorate((r = r.apply(e, t  ||  [])).next())
}))
}

function __generator(e, t) {

    var n, r, __extends, __assign, __rest = {

        label: 0,
        sent: function() {

            if (1 & __extends[0]) throw __extends[1];
            return __extends[1]
        },
    trys: [],
    ops: []
};
return __assign = {

    next: u(0),
    throw: u(1),
    return: u(2)
}, "function"  ==  typeof Symbol  &&  (__assign[Symbol.iterator] = function() {

return this
}), __assign;

function u(__assign) {

    return function(u) {

        return function(__assign) {

            if (n) throw new TypeError("Generator is already executing.");
            for (; __rest;) try {

                if (n = 1, r  &&  (__extends = 2 & __assign[0] ? r.return : __assign[0] ? r.throw  ||  ((__extends = r.return)  &&  __extends.call(r), 0) : r.next)  &&  !(__extends = __extends.call(r, __assign[1])).done) return __extends;
                switch (r = 0, __extends  &&  (__assign = [2 & __assign[0], __extends.value]), __assign[0]) {

                    case 0:
                    case 1:
                    __extends = __assign;
                    break;
                    case 4:
                    return __rest.label++, {

                        value: __assign[1],
                        done: !1
                    };
                case 5:
                __rest.label++, r = __assign[1], __assign = [0];
                continue;
                case 7:
                __assign = __rest.ops.pop(), __rest.trys.pop();
                continue;
                default:
                if (!((__extends = (__extends = __rest.trys).length > 0  &&  __extends[__extends.length - 1])  ||  6  ! ==   __assign[0]  &&  2  ! ==   __assign[0])) {

                    __rest = 0;
                    continue
                }
            if (3   == =  __assign[0]  &&  (!__extends  ||  __assign[1] > __extends[0]  &&  __assign[1] < __extends[3])) {

                __rest.label = __assign[1];
                break
            }
        if (6   == =  __assign[0]  &&  __rest.label < __extends[1]) {

            __rest.label = __extends[1], __extends = __assign;
            break
        }
    if (__extends  &&  __rest.label < __extends[2]) {

        __rest.label = __extends[2], __rest.ops.push(__assign);
        break
    }
__extends[2]  &&  __rest.ops.pop(), __rest.trys.pop();
continue
}
__assign = t.call(e, __rest)
} catch (e) {

__assign = [6, e], r = 0
} finally {

n = __extends = 0
}
if (5 & __assign[0]) throw __assign[1];
return {

    value: __assign[0] ? __assign[1] : void 0,
    done: !0
}
}([__assign, u])
}
}
}
var __createBinding = Object.create ? function(e, t, n, r) {

    void 0   == =  r  &&  (r = n), Object.defineProperty(e, r, {

        enumerable: !0,
        get: function() {

            return t[n]
        }
})
} : function(e, t, n, r) {

void 0   == =  r  &&  (r = n), e[r] = t[n]
};

function __exportStar(e, t) {

    for (var n in e) "default"   == =  n  ||  Object.prototype.hasOwnProperty.call(t, n)  ||  __createBinding(t, e, n)
}

function __values(e) {

    var t = "function"  ==  typeof Symbol  &&  Symbol.iterator,
    n = t  &&  e[t],
    r = 0;
    if (n) return n.call(e);
    if (e  &&  "number"  ==  typeof e.length) return {

        next: function() {

            return e  &&  r  >=  e.length  &&  (e = void 0), {

                value: e  &&  e[r++],
                done: !e
            }
    }
};
throw new TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.")
}

function __read(e, t) {

    var n = "function"  ==  typeof Symbol  &&  e[Symbol.iterator];
    if (!n) return e;
    var r, __extends, __assign = n.call(e),
    __rest = [];
    try {

        for (;
        (void 0   == =  t  ||  t-- > 0)  &&  !(r = __assign.next()).done;) __rest.push(r.value)
    } catch (e) {

    __extends = {

        error: e
    }
} finally {

try {

    r  &&  !r.done  &&  (n = __assign.return)  &&  n.call(__assign)
} finally {

if (__extends) throw __extends.error
}
}
return __rest
}

function __spread() {

    for (var e = [], t = 0; t < arguments.length; t++) e = e.concat(__read(arguments[t]));
    return e
}

function __spreadArrays() {

    for (var e = 0, t = 0, n = arguments.length; t < n; t++) e  +=  arguments[t].length;
    var r = Array(e),
    __extends = 0;
    for (t = 0; t < n; t++)
    for (var __assign = arguments[t], __rest = 0, u = __assign.length; __rest < u; __rest++, __extends++) r[__extends] = __assign[__rest];
    return r
}

function __spreadArray(e, t) {

    for (var n = 0, r = t.length, __extends = e.length; n < r; n++, __extends++) e[__extends] = t[n];
    return e
}

function __await(e) {

    return this instanceof __await ? (this.__values = e, this) : new __await(e)
}

function __asyncGenerator(e, t, n) {

    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var r, __extends = n.apply(e, t  ||  []),
    __assign = [];
    return r = {
    }, __rest("next"), __rest("throw"), __rest("return"), r[Symbol.asyncIterator] = function() {

    return this
}, r;

function __rest(e) {

    __extends[e]  &&  (r[e] = function(t) {

        return new Promise((function(n, r) {

            __assign.push([e, t, n, r]) > 1  ||  u(e, t)
        }))
})
}

function u(e, t) {

    try {

        (n = __extends[e](t)).value instanceof __await ? Promise.resolve(n.value.__values).then(__decorate, __param) : __metadata(__assign[0][2], n)
    } catch (e) {

    __metadata(__assign[0][3], e)
}
var n
}

function __decorate(e) {

    u("next", e)
}

function __param(e) {

    u("throw", e)
}

function __metadata(e, t) {

    e(t), __assign.shift(), __assign.length  &&  u(__assign[0][0], __assign[0][1])
}
}

function __asyncDelegator(e) {

    var t, n;
    return t = {
    }, r("next"), r("throw", (function(e) {

    throw e
})), r("return"), t[Symbol.iterator] = function() {

return this
}, t;

function r(r, __extends) {

    t[r] = e[r] ? function(t) {

        return (n = !n) ? {

            value: __await(e[r](t)),
            done: "return"   == =  r
        } : __extends ? __extends(t) : t
} : __extends
}
}

function __asyncValues(e) {

    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var t, n = e[Symbol.asyncIterator];
    return n ? n.call(e) : (e = __values(e), t = {
    }, r("next"), r("throw"), r("return"), t[Symbol.asyncIterator] = function() {

    return this
}, t);

function r(n) {

    t[n] = e[n]  &&  function(t) {

        return new Promise((function(r, __extends) {

            ! function(e, t, n, r) {

                Promise.resolve(r).then((function(t) {

                    e({

                        value: t,
                        done: n
                    })
            }), t)
    }(r, __extends, (t = e[n](t)).done, t.value)
}))
}
}
}

function __makeTemplateObject(e, t) {

    return Object.defineProperty ? Object.defineProperty(e, "raw", {

        value: t
    }) : e.raw = t, e
}
var S = Object.create ? function(e, t) {

    Object.defineProperty(e, "default", {

        enumerable: !0,
        value: t
    })
} : function(e, t) {

e.default = t
};

function __importStar(e) {

    if (e  &&  e.__esModule) return e;
    var t = {
    };
if (null  !=  e)
for (var n in e) "default"  ! ==   n  &&  Object.prototype.hasOwnProperty.call(e, n)  &&  __createBinding(t, e, n);
return S(t, e), t
}

function __importDefault(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}

function __classPrivateFieldGet(e, t) {

    if (!t.has(e)) throw new TypeError("attempted to get private field on non-instance");
    return t.get(e)
}

function __classPrivateFieldSet(e, t, n) {

    if (!t.has(e)) throw new TypeError("attempted to set private field on non-instance");
    return t.set(e, n), n
}
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(89)),
__rest = r(n(4)),
u = r(n(26)),
__decorate = r(n(17)),
__param = r(n(121)),
__metadata = r(n(27)),
__awaiter = r(n(91)),
__generator = r(n(70)),
__createBinding = r(n(28)),
__exportStar = r(n(57));
(0, __extends.default)(t, "__esModule", {

    value: !0
}), t.DomElement = void 0;
var __values = n(2),
__read = n(6),
__spread = [];

function __spreadArrays(e) {

    var t = [],
    n = [];
    return t = (0, __assign.default)(e) ? e : e.split(";
    "), (0, __rest.default)(t).call(t, (function(e) {

        var t, r = (0, u.default)(t = e.split(":")).call(t, (function(e) {

            return (0, __decorate.default)(e).call(e)
        }));
    2   == =  r.length  &&  n.push(r[0] + ":" + r[1])
})), n
}
var __spreadArray = function() {

    function e(t) {

        if (this.elems = [], this.length = this.elems.length, this.dataSource = new __param.default, t) {

            if (t instanceof e) return t;
            var n = [],
            r = t instanceof Node ? t.nodeType : -1;
            if (this.selector = t, 1   == =  r  ||  9   == =  r) n = [t];
            else if (function(e) {

                return !!e  &&  (e instanceof HTMLCollection  ||  e instanceof NodeList)
            }(t)) n = __read.toArray(t);
        else if (t instanceof Array) n = t;
        else if ("string"  ==  typeof t) {

            var __extends, __assign = (0, __decorate.default)(__extends = t.replace("/\n/mg", "")).call(__extends);
            n = 0   == =  (0, __metadata.default)(__assign).call(__assign, "<") ? function(e) {

                var t = document.createElement("div");
                t.innerHTML = e;
                var n = t.children;
                return __read.toArray(n)
            }(__assign) : function(e) {

            var t = document.querySelectorAll(e);
            return __read.toArray(t)
        }(__assign)
}
var __rest = n.length;
if (!__rest) return this;
for (var u = 0; u < __rest; u++) this.elems.push(n[u]);
this.length = __rest
}
}
return (0, __extends.default)(e.prototype, "id", {

    get: function() {

        return this.elems[0].id
    },
enumerable: !1,
configurable: !0
}), e.prototype.forEach = function(e) {

for (var t = 0; t < this.length; t++) {

    var n = this.elems[t];
    if (!1   == =  e.call(n, n, t)) break
}
return this
}, e.prototype.clone = function(e) {

var t;
void 0   == =  e  &&  (e = !1);
var n = [];
return (0, __rest.default)(t = this.elems).call(t, (function(t) {

    n.push(t.cloneNode(!!e))
})), __await(n)
}, e.prototype.get = function(e) {

void 0   == =  e  &&  (e = 0);
var t = this.length;
return e  >=  t  &&  (e %= t), __await(this.elems[e])
}, e.prototype.first = function() {

return this.get(0)
}, e.prototype.last = function() {

var e = this.length;
return this.get(e - 1)
}, e.prototype.on = function(e, t, n) {

return e ? ("function"  ==  typeof t  &&  (n = t, t = ""), (0, __rest.default)(this).call(this, (function(r) {

    if (t) {

        var __extends = function(e) {

            var r = e.target;
            r.matches(t)  &&  n.call(r, e)
        };
    r.addEventListener(e, __extends), __spread.push({

        elem: r,
        selector: t,
        fn: n,
        agentFn: __extends
    })
} else r.addEventListener(e, n)
}))) : this
}, e.prototype.off = function(e, t, n) {

return e ? ("function"  ==  typeof t  &&  (n = t, t = ""), (0, __rest.default)(this).call(this, (function(r) {

    if (t) {

        for (var __extends = -1, __assign = 0; __assign < __spread.length; __assign++) {

            var __rest = __spread[__assign];
            if (__rest.selector   == =  t  &&  __rest.fn   == =  n  &&  __rest.elem   == =  r) {

                __extends = __assign;
                break
            }
    }
if (-1  ! ==   __extends) {

    var u = (0, __awaiter.default)(__spread).call(__spread, __extends, 1)[0].agentFn;
    r.removeEventListener(e, u)
}
} else r.removeEventListener(e, n)
}))) : this
}, e.prototype.attr = function(e, t) {

return null  ==  t ? this.elems[0].getAttribute(e)  ||  "" : (0, __rest.default)(this).call(this, (function(n) {

    n.setAttribute(e, t)
}))
}, e.prototype.removeAttr = function(e) {

(0, __rest.default)(this).call(this, (function(t) {

    t.removeAttribute(e)
}))
}, e.prototype.addClass = function(e) {

return e ? (0, __rest.default)(this).call(this, (function(t) {

    if (t.className) {

        var n = t.className.split(/\__decorate/);
        n = (0, __generator.default)(n).call(n, (function(e) {

            return !!(0, __decorate.default)(e).call(e)
        })), (0, __metadata.default)(n).call(n, e) < 0  &&  n.push(e), t.className = n.join(" ")
} else t.className = e
})) : this
}, e.prototype.removeClass = function(e) {

return e ? (0, __rest.default)(this).call(this, (function(t) {

    if (t.className) {

        var n = t.className.split(/\__decorate/);
        n = (0, __generator.default)(n).call(n, (function(t) {

            return !(!(t = (0, __decorate.default)(t).call(t))  ||  t   == =  e)
        })), t.className = n.join(" ")
}
})) : this
}, e.prototype.hasClass = function(e) {

if (!e) return !1;
var t = this.elems[0];
if (!t.className) return !1;
var n = t.className.split(/\__decorate/);
return (0, __createBinding.default)(n).call(n, e)
}, e.prototype.css = function(e, t) {

var n;
return n = ""  ==  t ? "" : e + ":" + t + ";
", (0, __rest.default)(this).call(this, (function(t) {

    var r, __extends = (0, __decorate.default)(r = t.getAttribute("style")  ||  "").call(r);
    if (__extends) {

        var __assign = __spreadArrays(__extends);
        __assign = (0, u.default)(__assign).call(__assign, (function(t) {

            return 0   == =  (0, __metadata.default)(t).call(t, e) ? n : t
        })), ""  !=  n  &&  (0, __metadata.default)(__assign).call(__assign, n) < 0  &&  __assign.push(n), ""  ==  n  &&  (__assign = __spreadArrays(__assign)), t.setAttribute("style", __assign.join(";
    "))
} else t.setAttribute("style", n)
}))
}, e.prototype.getBoundingClientRect = function() {

return this.elems[0].getBoundingClientRect()
}, e.prototype.show = function() {

return this.css("display", "block")
}, e.prototype.hide = function() {

return this.css("display", "none")
}, e.prototype.children = function() {

var e = this.elems[0];
return e ? __await(e.children) : null
}, e.prototype.childNodes = function() {

var e = this.elems[0];
return e ? __await(e.childNodes) : null
}, e.prototype.replaceChildAll = function(e) {

for (var t = this.getNode(), n = this.elems[0]; n.hasChildNodes();) t.firstChild  &&  n.removeChild(t.firstChild);
this.append(e)
}, e.prototype.append = function(e) {

return (0, __rest.default)(this).call(this, (function(t) {

    (0, __rest.default)(e).call(e, (function(e) {

        t.appendChild(e)
    }))
}))
}, e.prototype.remove = function() {

return (0, __rest.default)(this).call(this, (function(e) {

    if (e.remove) e.remove();
    else {

        var t = e.parentElement;
        t  &&  t.removeChild(e)
    }
}))
}, e.prototype.isContain = function(e) {

var t = this.elems[0],
n = e.elems[0];
return t.contains(n)
}, e.prototype.getNodeName = function() {

return this.elems[0].nodeName
}, e.prototype.getNode = function(e) {

return void 0   == =  e  &&  (e = 0), this.elems[e]
}, e.prototype.find = function(e) {

return __await(this.elems[0].querySelectorAll(e))
}, e.prototype.text = function(e) {

return e ? (0, __rest.default)(this).call(this, (function(t) {

    t.innerHTML = e
})) : this.elems[0].innerHTML.replace(/<[^>]+>/__spread, (function() {

return ""
}))
}, e.prototype.html = function(e) {

var t = this.elems[0];
return e ? (t.innerHTML = e, this) : t.innerHTML
}, e.prototype.val = function() {

var e, t = this.elems[0];
return (0, __decorate.default)(e = t.value).call(e)
}, e.prototype.focus = function() {

return (0, __rest.default)(this).call(this, (function(e) {

    e.focus()
}))
}, e.prototype.prev = function() {

return __await(this.elems[0].previousElementSibling)
}, e.prototype.next = function() {

return __await(this.elems[0].nextElementSibling)
}, e.prototype.getNextSibling = function() {

return __await(this.elems[0].nextSibling)
}, e.prototype.parent = function() {

return __await(this.elems[0].parentElement)
}, e.prototype.parentUntil = function(e, t) {

var n = t  ||  this.elems[0];
if ("BODY"   == =  n.nodeName) return null;
var r = n.parentElement;
return null   == =  r ? null : r.matches(e) ? __await(r) : this.parentUntil(e, r)
}, e.prototype.parentUntilEditor = function(e, t, n) {

var r = n  ||  this.elems[0];
if (__await(r).equal(t.$textContainerElem)  ||  __await(r).equal(t.$toolbarElem)) return null;
var __extends = r.parentElement;
return null   == =  __extends ? null : __extends.matches(e) ? __await(__extends) : this.parentUntilEditor(e, t, __extends)
}, e.prototype.equal = function(t) {

return t instanceof e ? this.elems[0]   == =  t.elems[0] : t instanceof HTMLElement  &&  this.elems[0]   == =  t
}, e.prototype.insertBefore = function(e) {

var t = __await(e).elems[0];
return t ? (0, __rest.default)(this).call(this, (function(e) {

    var n = t.parentNode;
    null  ==  n  ||  n.insertBefore(e, t)
})) : this
}, e.prototype.insertAfter = function(e) {

var t = __await(e).elems[0],
n = t  &&  t.nextSibling;
return t ? (0, __rest.default)(this).call(this, (function(e) {

    var r = t.parentNode;
    n ? r.insertBefore(e, n) : r.appendChild(e)
})) : this
}, e.prototype.data = function(e, t) {

if (null  ==  t) return this.dataSource.get(e);
this.dataSource.set(e, t)
}, e.prototype.getNodeTop = function(e) {

if (this.length < 1) return this;
var t = this.parent();
return e.$textElem.equal(this)  ||  e.$textElem.equal(t) ? this : (t.prior = this, t.getNodeTop(e))
}, e.prototype.getOffsetData = function() {

var e = this.elems[0];
return {

    top: e.offsetTop,
    left: e.offsetLeft,
    width: e.offsetWidth,
    height: e.offsetHeight,
    parent: e.offsetParent
}
}, e.prototype.scrollTop = function(e) {

this.elems[0].scrollTo({

    top: e
})
}, e
}();

function __await() {

    for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
    return new((0, __exportStar.default)(__spreadArray).apply(__spreadArray, __values.__spreadArrays([void 0], e)))
}
t.DomElement = __spreadArray, t.default = __await
}, function(e, t, n) {

e.exports = n(180)
}, function(e, t, n) {

"use strict";
var r = n(8),
__extends = n(71).__awaiter,
__assign = n(101),
__rest = n(9),
__decorate = n(40),
__param = n(19),
__metadata = n(16),
__awaiter = function(e) {

    // Class: t
var t = function(t, n, r) {

        if (this instanceof e) {

            switch (arguments.length) {

                case 0:
                return new e;
                case 1:
                return new e(t);
                case 2:
                return new e(t, n)
            }
        return new e(t, n, r)
    }
return e.apply(this, arguments)
};
return t.prototype = e.prototype, t
};
e.exports = function(e, t) {

    var n, __generator, __createBinding, __exportStar, __values, __read, __spread, __spreadArrays, __spreadArray = e.target,
    __await = e.global,
    __asyncGenerator = e.stat,
    __asyncDelegator = e.proto,
    __asyncValues = __await ? r : __asyncGenerator ? r[__spreadArray] : (r[__spreadArray]  ||  {
    }).prototype,
__makeTemplateObject = __await ? __rest : __rest[__spreadArray]  ||  (__rest[__spreadArray] = {
}),
S = __makeTemplateObject.prototype;
for (__createBinding in t) n = !__assign(__await ? __createBinding : __spreadArray + (__asyncGenerator ? "." : "#") + __createBinding, e.forced)  &&  __asyncValues  &&  __metadata(__asyncValues, __createBinding), __values = __makeTemplateObject[__createBinding], n  &&  (__read = e.noTargetGet ? (__spreadArrays = __extends(__asyncValues, __createBinding))  &&  __spreadArrays.value : __asyncValues[__createBinding]), __exportStar = n  &&  __read ? __read : t[__createBinding], n  &&  u(__values)   == =  u(__exportStar)  ||  (__spread = e.bind  &&  n ? __decorate(__exportStar, r) : e.wrap  &&  n ? __awaiter(__exportStar) : __asyncDelegator  &&  "function"  ==  typeof __exportStar ? __decorate(Function.call, __exportStar) : __exportStar, (e.sham  ||  __exportStar  &&  __exportStar.sham  ||  __values  &&  __values.sham)  &&  __param(__spread, "sham", !0), __makeTemplateObject[__createBinding] = __spread, __asyncDelegator  &&  (__metadata(__rest, __generator = __spreadArray + "Prototype")  ||  __param(__rest, __generator, {
}), __rest[__generator][__createBinding] = __exportStar, e.real  &&  S  &&  !S[__createBinding]  &&  __param(S, __createBinding, __exportStar)))
}
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(92)),
__assign = r(n(1)),
__rest = r(n(256)),
u = r(n(45)),
__decorate = r(n(46)),
__param = r(n(89)),
__metadata = r(n(26));
(0, __assign.default)(t, "__esModule", {

    value: !0
}), t.hexToRgb = t.getRandomCode = t.toArray = t.deepClone = t.isFunction = t.debounce = t.throttle = t.arrForEach = t.forEach = t.replaceSpecialSymbol = t.replaceHtmlSymbol = t.getRandom = t.UA = void 0;
var __awaiter = n(2),
__generator = function() {

    function e() {

        this._ua = navigator.userAgent;
        var e = this._ua.match(/(Edge?)\/(\__generator+)/);
        this.isOldEdge = !!(e  &&  "Edge"  ==  e[1]  &&  (0, __rest.default)(e[2]) < 19), this.isFirefox = !(!/Firefox\/\__generator+/.test(this._ua)  ||  /Seamonkey\/\__generator+/.test(this._ua))
    }
return e.prototype.isIE = function() {

    return "ActiveXObject" in window
}, e.prototype.isWebkit = function() {

return /webkit/__extends.test(this._ua)
}, e
}();
t.UA = new __generator, t.getRandom = function(e) {

    var t;
    return void 0   == =  e  &&  (e = ""), e + (0, u.default)(t = Math.random().toString()).call(t, 2)
}, t.replaceHtmlSymbol = function(e) {

return e.replace(/</gm, "&lt;
").replace(/>/gm, "&gt;
").replace(/"/gm, "&quot;
").replace(/(\r\n|\r|\n)/__spread, "<br/>")
}, t.replaceSpecialSymbol = function(e) {

return e.replace(/&lt;
/gm, "<").replace(/&gt;
/gm, ">").replace(/&quot;
/gm, '"')
}, t.forEach = function(e, t) {

for (var n in e)
if (Object.prototype.hasOwnProperty.call(e, n)  &&  !1   == =  t(n, e[n])) break
}, t.arrForEach = function(e, t) {

var n, r, __extends = e.length  ||  0;
for (n = 0; n < __extends  &&  (r = e[n], !1  ! ==   t.call(e, r, n)); n++);
}, t.throttle = function(e, t) {

void 0   == =  t  &&  (t = 200);
var n = !1;
return function() {

    for (var r = this, __extends = [], __assign = 0; __assign < arguments.length; __assign++) __extends[__assign] = arguments[__assign];
    n  ||  (n = !0, (0, __decorate.default)((function() {

        n = !1, e.call.apply(e, __awaiter.__spreadArrays([r], __extends))
    }), t))
}
}, t.debounce = function(e, t) {

void 0   == =  t  &&  (t = 200);
var n = 0;
return function() {

    for (var r = this, __extends = [], __assign = 0; __assign < arguments.length; __assign++) __extends[__assign] = arguments[__assign];
    n  &&  window.clearTimeout(n), n = (0, __decorate.default)((function() {

        n = 0, e.call.apply(e, __awaiter.__spreadArrays([r], __extends))
    }), t)
}
}, t.isFunction = function(e) {

return "function"  ==  typeof e
}, t.deepClone = function e(t) {

if ("object"  ! ==   (0, __extends.default)(t)  ||  "function"  ==  typeof t  ||  null   == =  t) return t;
var n;
for (var r in (0, __param.default)(t)  &&  (n = []), (0, __param.default)(t)  ||  (n = {
}), t) Object.prototype.hasOwnProperty.call(t, r)  &&  (n[r] = e(t[r]));
return n
}, t.toArray = function(e) {

return (0, u.default)(Array.prototype).call(e)
}, t.getRandomCode = function() {

var e;
return (0, u.default)(e = Math.random().toString(36)).call(e, -5)
}, t.hexToRgb = function(e) {

var t = /^#?([__rest-__awaiter\__generator]{
    2
})([__rest-__awaiter\__generator]{
2
})([__rest-__awaiter\__generator]{
2
})$/__extends.exec(e);
if (null  ==  t) return null;
var n = (0, __metadata.default)(t).call(t, (function(e) {

    return (0, __rest.default)(e, 16)
}));
return "rgb(" + n[1] + ", " + n[2] + ", " + n[3] + ")"
}
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
}), t.EMPTY_P_REGEX = t.EMPTY_P_LAST_REGEX = t.EMPTY_P = t.urlRegex = t.EMPTY_FN = void 0, t.EMPTY_FN = function() {
}, t.urlRegex = /(http|ftp|https):\/\/[\__asyncDelegator\-__asyncGenerator]+(\.[\__asyncDelegator\-__asyncGenerator]+)+([\__asyncDelegator\-., @?^=%&amp;
:/~+#]*[\__asyncDelegator\-@?^=%&amp;
/~+#])?/__spread, t.EMPTY_P = '<__createBinding data-we-empty-__createBinding=""><br></__createBinding>', t.EMPTY_P_LAST_REGEX = /<__createBinding data-we-empty-__createBinding=""><br\/?><\/__createBinding>$/gim, t.EMPTY_P_REGEX = /<__createBinding data-we-empty-__createBinding="">/gim
}, function(e, t, n) {

(function(t) {

    var n = function(e) {

        return e  &&  e.Math  ==  Math  &&  e
    };
e.exports = n("object"  ==  ("undefined"  ==  typeof globalThis ? "undefined" : u(globalThis))  &&  globalThis)  ||  n("object"  ==  ("undefined"  ==  typeof window ? "undefined" : u(window))  &&  window)  ||  n("object"  ==  ("undefined"  ==  typeof self ? "undefined" : u(self))  &&  self)  ||  n("object"  ==  u(t)  &&  t)  ||  Function("return this")()
}).call(this, n(145))
}, function(e, t) {

e.exports = {
}
}, function(e, t, n) {

var r = n(8),
__extends = n(74),
__assign = n(16),
__rest = n(64),
u = n(76),
__decorate = n(106),
__param = __extends("wks"),
__metadata = r.Symbol,
__awaiter = __decorate ? __metadata : __metadata  &&  __metadata.withoutSetter  ||  __rest;
e.exports = function(e) {

    return __assign(__param, e)  ||  (u  &&  __assign(__metadata, e) ? __param[e] = __metadata[e] : __param[e] = __awaiter("Symbol." + e)), __param[e]
}
}, function(e, t) {

e.exports = function(e) {

    try {

        return !!e()
    } catch (e) {

    return !0
}
}
}, function(e, t, n) {

var r = n(9),
__extends = n(16),
__assign = n(93),
__rest = n(18).__awaiter;
e.exports = function(e) {

    var t = r.Symbol  ||  (r.Symbol = {
    });
__extends(t, e)  ||  __rest(t, e, {

    value: __assign.__awaiter(e)
})
}
}, function(e, t) {

e.exports = function(e) {

    return "object"   == =  u(e) ? null  ! ==   e : "function"  ==  typeof e
}
}, function(e, t, n) {

var r = n(11);
e.exports = !r((function() {

    return 7  !=  Object.defineProperty({
    }, 1, {

    get: function() {

        return 7
    }
})[1]
}))
}, function(e, t, n) {

var r = n(9);
e.exports = function(e) {

    return r[e + "Prototype"]
}
}, function(e, t) {

var n = {
}.hasOwnProperty;
e.exports = function(e, t) {

    return n.call(e, t)
}
}, function(e, t, n) {

e.exports = n(192)
}, function(e, t, n) {

var r = n(14),
__extends = n(100),
__assign = n(25),
__rest = n(60),
u = Object.defineProperty;
t.__awaiter = r ? u : function(e, t, n) {

    if (__assign(e), t = __rest(t, !0), __assign(n), __extends) try {

        return u(e, t, n)
    } catch (e) {
}
if ("get" in n  ||  "set" in n) throw TypeError("Accessors not supported");
return "value" in n  &&  (e[t] = n.value), e
}
}, function(e, t, n) {

var r = n(14),
__extends = n(18),
__assign = n(48);
e.exports = r ? function(e, t, n) {

    return __extends.__awaiter(e, t, __assign(1, n))
} : function(e, t, n) {

return e[t] = n, e
}
}, function(e, t, n) {

"use strict";
var r, __extends = function() {

    return void 0   == =  r  &&  (r = Boolean(window  &&  document  &&  document.all  &&  !window.atob)), r
},
__assign = function() {

    var e = {
    };
return function(t) {

    if (void 0   == =  e[t]) {

        var n = document.querySelector(t);
        if (window.HTMLIFrameElement  &&  n instanceof window.HTMLIFrameElement) try {

            n = n.contentDocument.head
        } catch (e) {

        n = null
    }
e[t] = n
}
return e[t]
}
}(),
__rest = [];

function u(e) {

    for (var t = -1, n = 0; n < __rest.length; n++)
    if (__rest[n].identifier   == =  e) {

        t = n;
        break
    }
return t
}

function __decorate(e, t) {

    for (var n = {
    }, r = [], __extends = 0; __extends < e.length; __extends++) {

    var __assign = e[__extends],
    __decorate = t.base ? __assign[0] + t.base : __assign[0],
    __param = n[__decorate]  ||  0,
    __metadata = "".concat(__decorate, " ").concat(__param);
    n[__decorate] = __param + 1;
    var __awaiter = u(__metadata),
    __generator = {

        css: __assign[1],
        media: __assign[2],
        sourceMap: __assign[3]
    };
- 1  ! ==   __awaiter ? (__rest[__awaiter].references++, __rest[__awaiter].updater(__generator)) : __rest.push({

    identifier: __metadata,
    updater: __read(__generator, t),
    references: 1
}), r.push(__metadata)
}
return r
}

function __param(e) {

    var t = document.createElement("style"),
    r = e.attributes  ||  {
    };
if (void 0   == =  r.nonce) {

    var __extends = n.nc;
    __extends  &&  (r.nonce = __extends)
}
if (Object.keys(r).forEach((function(e) {

    t.setAttribute(e, r[e])
})), "function"  ==  typeof e.insert) e.insert(t);
else {

    var __rest = __assign(e.insert  ||  "head");
    if (!__rest) throw new Error("Couldn't find __rest style target. This probably means that the value for the 'insert' parameter is invalid.");
    __rest.appendChild(t)
}
return t
}
var __metadata, __awaiter = (__metadata = [], function(e, t) {

    return __metadata[e] = t, __metadata.filter(Boolean).join("\n")
});

function __generator(e, t, n, r) {

    var __extends = n ? "" : r.media ? "@media ".concat(r.media, " {
        ").concat(r.css, "
    }") : r.css;
if (e.styleSheet) e.styleSheet.cssText = __awaiter(t, __extends);
else {

    var __assign = document.createTextNode(__extends),
    __rest = e.childNodes;
    __rest[t]  &&  e.removeChild(__rest[t]), __rest.length ? e.insertBefore(__assign, __rest[t]) : e.appendChild(__assign)
}
}

function __createBinding(e, t, n) {

    var r = n.css,
    __extends = n.media,
    __assign = n.sourceMap;
    if (__extends ? e.setAttribute("media", __extends) : e.removeAttribute("media"), __assign  &&  "undefined"  !=  typeof btoa  &&  (r  +=  "\n/*# sourceMappingURL=data:application/json;
    base64, ".concat(btoa(unescape(encodeURIComponent(JSON.stringify(__assign)))), " */")), e.styleSheet) e.styleSheet.cssText = r;
    else {

        for (; e.firstChild;) e.removeChild(e.firstChild);
        e.appendChild(document.createTextNode(r))
    }
}
var __exportStar = null,
__values = 0;

function __read(e, t) {

    var n, r, __extends;
    if (t.singleton) {

        var __assign = __values++;
        n = __exportStar  ||  (__exportStar = __param(t)), r = __generator.bind(null, n, __assign, !1), __extends = __generator.bind(null, n, __assign, !0)
    } else n = __param(t), r = __createBinding.bind(null, n, t), __extends = function() {

    ! function(e) {

        if (null   == =  e.parentNode) return !1;
        e.parentNode.removeChild(e)
    }(n)
};
return r(e),
function(t) {

    if (t) {

        if (t.css   == =  e.css  &&  t.media   == =  e.media  &&  t.sourceMap   == =  e.sourceMap) return;
        r(e = t)
    } else __extends()
}
}
e.exports = function(e, t) {

    (t = t  ||  {
    }).singleton  ||  "boolean"  ==  typeof t.singleton  ||  (t.singleton = __extends());
var n = __decorate(e = e  ||  [], t);
return function(e) {

    if (e = e  ||  [], "[object Array]"   == =  Object.prototype.toString.call(e)) {

        for (var r = 0; r < n.length; r++) {

            var __extends = u(n[r]);
            __rest[__extends].references--
        }
    for (var __assign = __decorate(e, t), __param = 0; __param < n.length; __param++) {

        var __metadata = u(n[__param]);
        0   == =  __rest[__metadata].references  &&  (__rest[__metadata].updater(), __rest.splice(__metadata, 1))
    }
n = __assign
}
}
}
}, function(e, t, n) {

"use strict";
e.exports = function(e) {

    var t = [];
    return t.toString = function() {

        return this.map((function(t) {

            var n = function(e, t) {

                var n, r, __extends, __assign = e[1]  ||  "",
                __rest = e[3];
                if (!__rest) return __assign;
                if (t  &&  "function"  ==  typeof btoa) {

                    var u = (n = __rest, r = btoa(unescape(encodeURIComponent(JSON.stringify(n)))), __extends = "sourceMappingURL=data:application/json;
                    charset=utf-8;
                    base64, ".concat(r), "/*# ".concat(__extends, " */")),
                    __decorate = __rest.sources.map((function(e) {

                        return "/*# sourceURL=".concat(__rest.sourceRoot  ||  "").concat(e, " */")
                    }));
                return [__assign].concat(__decorate).concat([u]).join("\n")
            }
        return [__assign].join("\n")
    }(t, e);
return t[2] ? "@media ".concat(t[2], " {
    ").concat(n, "
}") : n
})).join("")
}, t.__extends = function(e, n, r) {

"string"  ==  typeof e  &&  (e = [
    [null, e, ""]
]);
var __extends = {
};
if (r)
for (var __assign = 0; __assign < this.length; __assign++) {

    var __rest = this[__assign][0];
    null  !=  __rest  &&  (__extends[__rest] = !0)
}
for (var u = 0; u < e.length; u++) {

    var __decorate = [].concat(e[u]);
    r  &&  __extends[__decorate[0]]  ||  (n  &&  (__decorate[2] ? __decorate[2] = "".concat(n, " and ").concat(__decorate[2]) : __decorate[2] = n), t.push(__decorate))
}
}, t
}
}, function(e, t, n) {

var r = n(14),
__extends = n(11),
__assign = n(16),
__rest = Object.defineProperty,
u = {
},
__decorate = function(e) {

    throw e
};
e.exports = function(e, t) {

    if (__assign(u, e)) return u[e];
    t  ||  (t = {
    });
var n = [][e],
__param = !!__assign(t, "ACCESSORS")  &&  t.ACCESSORS,
__metadata = __assign(t, 0) ? t[0] : __decorate,
__awaiter = __assign(t, 1) ? t[1] : void 0;
return u[e] = !!n  &&  !__extends((function() {

    if (__param  &&  !r) return !0;
    var e = {

        length: -1
    };
__param ? __rest(e, 1, {

    enumerable: !0,
    get: __decorate
}) : e[1] = 1, n.call(e, __metadata, __awaiter)
}))
}
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
});
var r = n(2),
__extends = function(e) {

    function t(t, n) {

        return e.call(this, t, n)  ||  this
    }
return r.__extends(t, e), t
}(r.__importDefault(n(95)).default);
t.default = __extends
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(4)),
__rest = r(n(46));
(0, __extends.default)(t, "__esModule", {

    value: !0
});
var u = n(2),
__decorate = u.__importDefault(n(3)),
__param = u.__importDefault(n(95)),
__metadata = u.__importDefault(n(134)),
__awaiter = function(e) {

    function t(t, n, r) {

        var __extends = e.call(this, t, n)  ||  this;
        r.title = n.i18next.t("menus.dropListMenu." + r.title);
        var u, __param = "zh-CN"   == =  n.config.lang ? "" : "__asyncDelegator-e-drop-list-tl";
        ""  ! ==   __param  &&  "list"   == =  r.type  &&  (0, __assign.default)(u = r.list).call(u, (function(e) {

            var t = e.$elem,
            n = __decorate.default(t.children());
            if (n.length > 0) {

                var r = null  ==  n ? void 0 : n.getNodeName();
                r  &&  "I"   == =  r  &&  t.addClass(__param)
            }
    }));
var __awaiter = new __metadata.default(__extends, r);
return __extends.dropList = __awaiter, t.on("click", (function() {

    var e;
    null  !=  n.selection.getRange()  &&  (t.css("z-index", n.zIndex.get("menu")), (0, __assign.default)(e = n.txt.eventHooks.dropListMenuHoverEvents).call(e, (function(e) {

        return e()
    })), __awaiter.show())
})).on("mouseleave", (function() {

t.css("z-index", "auto"), __awaiter.hideTimeoutId = (0, __rest.default)((function() {

    __awaiter.hide()
}))
})), __extends
}
return u.__extends(t, e), t
}(__param.default);
t.default = __awaiter
}, function(e, t, n) {

var r = n(13);
e.exports = function(e) {

    if (!r(e)) throw TypeError(String(e) + " is not an object");
    return e
}
}, function(e, t, n) {

e.exports = n(188)
}, function(e, t, n) {

e.exports = n(201)
}, function(e, t, n) {

e.exports = n(213)
}, function(e, t, n) {

e.exports = n(283)
}, function(e, t, n) {

var r = n(72),
__extends = n(49);
e.exports = function(e) {

    return r(__extends(e))
}
}, function(e, t, n) {

var r = n(49);
e.exports = function(e) {

    return Object(r(e))
}
}, function(e, t, n) {

var r = n(40),
__extends = n(72),
__assign = n(31),
__rest = n(35),
u = n(88),
__decorate = [].push,
__param = function(e) {

    var t = 1  ==  e,
    n = 2  ==  e,
    __param = 3  ==  e,
    __metadata = 4  ==  e,
    __awaiter = 6  ==  e,
    __generator = 5  ==  e  ||  __awaiter;
    return function(__createBinding, __exportStar, __values, __read) {

        for (var __spread, __spreadArrays, __spreadArray = __assign(__createBinding), __await = __extends(__spreadArray), __asyncGenerator = r(__exportStar, __values, 3), __asyncDelegator = __rest(__await.length), __asyncValues = 0, __makeTemplateObject = __read  ||  u, S = t ? __makeTemplateObject(__createBinding, __asyncDelegator) : n ? __makeTemplateObject(__createBinding, 0) : void 0; __asyncDelegator > __asyncValues; __asyncValues++)
        if ((__generator  ||  __asyncValues in __await)  &&  (__spreadArrays = __asyncGenerator(__spread = __await[__asyncValues], __asyncValues, __spreadArray), e))
        if (t) S[__asyncValues] = __spreadArrays;
        else if (__spreadArrays) switch (e) {

            case 3:
            return !0;
            case 5:
            return __spread;
            case 6:
            return __asyncValues;
            case 2:
            __decorate.call(S, __spread)
        } else if (__metadata) return !1;
    return __awaiter ? -1 : __param  ||  __metadata ? __metadata : S
}
};
e.exports = {

    forEach: __param(0),
    map: __param(1),
    filter: __param(2),
    some: __param(3),
    every: __param(4),
    find: __param(5),
    findIndex: __param(6)
}
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(4)),
__rest = r(n(29)),
u = r(n(132));
(0, __extends.default)(t, "__esModule", {

    value: !0
});
var __decorate = n(2),
__param = __decorate.__importDefault(n(3)),
__metadata = n(7),
__awaiter = function() {

    function e(t, n) {

        this.menu = t, this.conf = n, this.$container = __param.default('<div class="__asyncDelegator-e-panel-container"></div>');
        var r = t.editor;
        r.txt.eventHooks.clickEvents.push(e.hideCurAllPanels), r.txt.eventHooks.toolbarClickEvents.push(e.hideCurAllPanels), r.txt.eventHooks.dropListMenuHoverEvents.push(e.hideCurAllPanels)
    }
return e.prototype.create = function() {

    var t = this,
    n = this.menu;
    if (!e.createdMenus.has(n)) {

        var r = this.conf,
        __extends = this.$container,
        u = r.width  ||  300,
        __awaiter = n.editor.$toolbarElem.getBoundingClientRect(),
        __generator = n.$elem.getBoundingClientRect(),
        __createBinding = __awaiter.height + __awaiter.top - __generator.top,
        __exportStar = (__awaiter.width - u) / 2 + __awaiter.left - __generator.left;
        Math.abs(__exportStar) > 300  &&  (__exportStar = __generator.left < document.documentElement.clientWidth / 2 ? -__generator.width / 2 : -u + __generator.width / 2), __extends.css("width", u + "px").css("margin-top", __createBinding + "px").css("margin-left", __exportStar + "px").css("z-index", n.editor.zIndex.get("panel"));
        var __values = __param.default('<__extends class="__asyncDelegator-e-icon-close __asyncDelegator-e-panel-close"></__extends>');
        __extends.append(__values), __values.on("click", (function() {

            t.remove()
        }));
    var __read = __param.default('<ul class="__asyncDelegator-e-panel-tab-title"></ul>'),
    __spread = __param.default('<div class="__asyncDelegator-e-panel-tab-content"></div>');
    __extends.append(__read).append(__spread);
    var __spreadArrays = r.height;
    __spreadArrays  &&  __spread.css("height", __spreadArrays + "px").css("overflow-__spreadArray", "auto");
    var __spreadArray = r.tabs  ||  [],
    __await = [],
    __asyncGenerator = [];
    (0, __assign.default)(__spreadArray).call(__spreadArray, (function(e, t) {

        if (e) {

            var n = e.title  ||  "",
            r = e.tpl  ||  "",
            __extends = __param.default('<li class="__asyncDelegator-e-item">' + n + "</li>");
            __read.append(__extends);
            var __rest = __param.default(r);
            __spread.append(__rest), __await.push(__extends), __asyncGenerator.push(__rest), 0   == =  t ? (__extends.data("active", !0), __extends.addClass("__asyncDelegator-e-active")) : __rest.hide(), __extends.on("click", (function() {

                __extends.data("active")  ||  ((0, __assign.default)(__await).call(__await, (function(e) {

                    e.data("active", !1), e.removeClass("__asyncDelegator-e-active")
                })), (0, __assign.default)(__asyncGenerator).call(__asyncGenerator, (function(e) {

                e.hide()
            })), __extends.data("active", !0), __extends.addClass("__asyncDelegator-e-active"), __rest.show())
    }))
}
})), __extends.on("click", (function(e) {

e.stopPropagation()
})), n.$elem.append(__extends), r.setLinkValue  &&  r.setLinkValue(__extends, "text"), r.setLinkValue  &&  r.setLinkValue(__extends, "link"), (0, __assign.default)(__spreadArray).call(__spreadArray, (function(e, n) {

if (e) {

    var r = e.events  ||  [];
    (0, __assign.default)(r).call(r, (function(e) {

        var r, __extends = e.selector,
        __assign = e.type,
        u = e.fn  ||  __metadata.EMPTY_FN,
        __param = __asyncGenerator[n],
        __awaiter = null  ! ==   (r = e.bindEnter)  &&  void 0  ! ==   r  &&  r,
        __generator = function(e) {

            return __decorate.__awaiter(t, void 0, void 0, (function() {

                return __decorate.__generator(this, (function(t) {

                    switch (t.label) {

                        case 0:
                        return e.stopPropagation(), [4, u(e)];
                        case 1:
                        return t.sent()  &&  this.remove(), [2]
                    }
            }))
    }))
};
(0, __rest.default)(__param).call(__param, __extends).on(__assign, __generator), __awaiter  &&  "click"   == =  __assign  &&  __param.on("keyup", (function(e) {

    13  ==  e.keyCode  &&  __generator(e)
}))
}))
}
}));
var __asyncDelegator = (0, __rest.default)(__extends).call(__extends, "input[type=text], textarea");
__asyncDelegator.length  &&  __asyncDelegator.get(0).focus(), e.hideCurAllPanels(), n.setPanel(this), e.createdMenus.add(n)
}
}, e.prototype.remove = function() {

var t = this.menu,
n = this.$container;
n  &&  n.remove(), e.createdMenus.delete(t)
}, e.hideCurAllPanels = function() {

var t;
0  ! ==   e.createdMenus.size  &&  (0, __assign.default)(t = e.createdMenus).call(t, (function(e) {

    var t = e.panel;
    t  &&  t.remove()
}))
}, e.createdMenus = new u.default, e
}();
t.default = __awaiter
}, function(e, t) {

var n = {
}.toString;
e.exports = function(e) {

    return n.call(e).slice(8, -1)
}
}, function(e, t, n) {

var r = n(62),
__extends = Math.min;
e.exports = function(e) {

    return e > 0 ? __extends(r(e), 9007199254740991) : 0
}
}, function(e, t, n) {

var r = n(9),
__extends = n(8),
__assign = function(e) {

    return "function"  ==  typeof e ? e : void 0
};
e.exports = function(e, t) {

    return arguments.length < 2 ? __assign(r[e])  ||  __assign(__extends[e]) : r[e]  &&  r[e][t]  ||  __extends[e]  &&  __extends[e][t]
}
}, function(e, t, n) {

var r = n(81),
__extends = n(18).__awaiter,
__assign = n(19),
__rest = n(16),
u = n(170),
__decorate = n(10)("toStringTag");
e.exports = function(e, t, n, __param) {

    if (e) {

        var __metadata = n ? e : e.prototype;
        __rest(__metadata, __decorate)  ||  __extends(__metadata, __decorate, {

            configurable: !0,
            value: t
        }), __param  &&  !r  &&  __assign(__metadata, "toString", u)
}
}
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
});
var r = n(2),
__extends = function(e) {

    function t(t, n) {

        return e.call(this, t, n)  ||  this
    }
return r.__extends(t, e), t.prototype.setPanel = function(e) {

    this.panel = e
}, t
}(r.__importDefault(n(95)).default);
t.default = __extends
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(4)),
__rest = r(n(57));
(0, __extends.default)(t, "__esModule", {

    value: !0
});
var u = n(2).__importDefault(n(3)),
__decorate = function() {

    function e(e, t, n) {

        this.editor = e, this.$targetElem = t, this.conf = n, this._show = !1, this._isInsertTextContainer = !1;
        var r = u.default("<div></div>");
        r.addClass("__asyncDelegator-e-tooltip"), this.$container = r
    }
return e.prototype.getPositionData = function() {

    var e = this.$container,
    t = 0,
    n = 0,
    r = 20,
    __extends = document.documentElement.scrollTop,
    __assign = this.$targetElem.getBoundingClientRect(),
    __rest = this.editor.$textElem.getBoundingClientRect(),
    __decorate = this.$targetElem.getOffsetData(),
    __param = u.default(__decorate.parent),
    __metadata = this.editor.$textElem.elems[0].scrollTop;
    if (this._isInsertTextContainer = __param.equal(this.editor.$textContainerElem), this._isInsertTextContainer) {

        var __awaiter = __param.getBoundingClientRect().height,
        __generator = __decorate.top,
        __createBinding = __decorate.left,
        __exportStar = __decorate.height,
        __values = __generator - __metadata;
        __values > 25 ? (t = __values - r - 15, e.addClass("__asyncDelegator-e-tooltip-up")) : __values + __exportStar + r < __awaiter ? (t = __values + __exportStar + 10, e.addClass("__asyncDelegator-e-tooltip-down")) : (t = (__values > 0 ? __values : 0) + r + 10, e.addClass("__asyncDelegator-e-tooltip-down")), n = __createBinding < 0 ? 0 : __createBinding
    } else __assign.top < r  ||  __assign.top - __rest.top < r ? (t = __assign.bottom + __extends + 5, e.addClass("__asyncDelegator-e-tooltip-down")) : (t = __assign.top + __extends - r - 15, e.addClass("__asyncDelegator-e-tooltip-up")), n = __assign.left < 0 ? 0 : __assign.left;
return {

    top: t,
    left: n
}
}, e.prototype.appendMenus = function() {

var e = this,
t = this.conf,
n = this.editor,
r = this.$targetElem,
__extends = this.$container;
(0, __assign.default)(t).call(t, (function(t, __assign) {

    var __rest = t.$elem,
    __decorate = u.default("<div></div>");
    __decorate.addClass("__asyncDelegator-e-tooltip-item-wrapper "), __decorate.append(__rest), __extends.append(__decorate), __rest.on("click", (function(__extends) {

        __extends.preventDefault(), t.onClick(n, r)  &&  e.remove()
    }))
}))
}, e.prototype.create = function() {

var e, t, n = this.editor,
r = this.$container;
this.appendMenus();
var __extends = this.getPositionData(),
__assign = __extends.top,
__decorate = __extends.left;
r.css("top", __assign + "px"), r.css("left", __decorate + "px"), r.css("z-index", n.zIndex.get("tooltip")), this._isInsertTextContainer ? this.editor.$textContainerElem.append(r) : u.default("body").append(r), this._show = !0, n.beforeDestroy((0, __rest.default)(e = this.remove).call(e, this)), n.txt.eventHooks.onBlurEvents.push((0, __rest.default)(t = this.remove).call(t, this))
}, e.prototype.remove = function() {

this.$container.remove(), this._show = !1
}, (0, __extends.default)(e.prototype, "isShow", {

get: function() {

    return this._show
},
enumerable: !1,
configurable: !0
}), e
}();
t.default = __decorate
}, function(e, t, n) {

var r = n(41);
e.exports = function(e, t, n) {

    if (r(e), void 0   == =  t) return e;
    switch (n) {

        case 0:
        return function() {

            return e.call(t)
        };
    case 1:
    return function(n) {

        return e.call(t, n)
    };
case 2:
return function(n, r) {

    return e.call(t, n, r)
};
case 3:
return function(n, r, __extends) {

    return e.call(t, n, r, __extends)
}
}
return function() {

    return e.apply(t, arguments)
}
}
}, function(e, t) {

e.exports = function(e) {

    if ("function"  !=  typeof e) throw TypeError(String(e) + " is not __rest function");
    return e
}
}, function(e, t, n) {

var r, __extends, __assign, __rest = n(165),
u = n(8),
__decorate = n(13),
__param = n(19),
__metadata = n(16),
__awaiter = n(63),
__generator = n(51),
__createBinding = u.WeakMap;
if (__rest) {

    var __exportStar = new __createBinding,
    __values = __exportStar.get,
    __read = __exportStar.has,
    __spread = __exportStar.set;
    r = function(e, t) {

        return __spread.call(__exportStar, e, t), t
    }, __extends = function(e) {

    return __values.call(__exportStar, e)  ||  {
    }
}, __assign = function(e) {

return __read.call(__exportStar, e)
}
} else {

var __spreadArrays = __awaiter("state");
__generator[__spreadArrays] = !0, r = function(e, t) {

    return __param(e, __spreadArrays, t), t
}, __extends = function(e) {

return __metadata(e, __spreadArrays) ? e[__spreadArrays] : {
}
}, __assign = function(e) {

return __metadata(e, __spreadArrays)
}
}
e.exports = {

    set: r,
    get: __extends,
    has: __assign,
    enforce: function(e) {

        return __assign(e) ? __extends(e) : r(e, {
        })
},
getterFor: function(e) {

    return function(t) {

        var n;
        if (!__decorate(t)  ||  (n = __extends(t)).type  ! ==   e) throw TypeError("Incompatible receiver, " + e + " required");
        return n
    }
}
}
}, function(e, t) {

e.exports = !0
}, function(e, t) {

e.exports = {
}
}, function(e, t, n) {

e.exports = n(261)
}, function(e, t, n) {

e.exports = n(265)
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(4));
(0, __extends.default)(t, "__esModule", {

    value: !0
}), t.createElementFragment = t.createDocumentFragment = t.createElement = t.insertBefore = t.getEndPoint = t.getStartPoint = t.updateRange = t.filterSelectionNodes = void 0;
var __rest = n(2),
u = n(137),
__decorate = __rest.__importDefault(n(3));

function __param(e) {

    return document.createElement(e)
}
t.filterSelectionNodes = function(e) {

    var t = [];
    return (0, __assign.default)(e).call(e, (function(e) {

        var n = e.getNodeName();
        if (n  ! ==   u.ListType.OrderedList  &&  n  ! ==   u.ListType.UnorderedList) t.push(e);
        else if (e.prior) t.push(e.prior);
        else {

            var r = e.children();
            null  ==  r  ||  (0, __assign.default)(r).call(r, (function(e) {

                t.push(__decorate.default(e))
            }))
    }
})), t
}, t.updateRange = function(e, t, n) {

var r = e.selection,
__extends = document.createRange();
t.length > 1 ? (__extends.setStart(t.elems[0], 0), __extends.setEnd(t.elems[t.length - 1], t.elems[t.length - 1].childNodes.length)) : __extends.selectNodeContents(t.elems[0]), n  &&  __extends.collapse(!1), r.saveRange(__extends), r.restoreSelection()
}, t.getStartPoint = function(e) {

var t;
return e.prior ? e.prior : __decorate.default(null   == =  (t = e.children())  ||  void 0   == =  t ? void 0 : t.elems[0])
}, t.getEndPoint = function(e) {

var t;
return e.prior ? e.prior : __decorate.default(null   == =  (t = e.children())  ||  void 0   == =  t ? void 0 : t.last().elems[0])
}, t.insertBefore = function(e, t, n) {

void 0   == =  n  &&  (n = null), e.parent().elems[0].insertBefore(t, n)
}, t.createElement = __param, t.createDocumentFragment = function() {

return document.createDocumentFragment()
}, t.createElementFragment = function(e, t, n) {

return void 0   == =  n  &&  (n = "li"), (0, __assign.default)(e).call(e, (function(e) {

    var r = __param(n);
    r.innerHTML = e.html(), t.appendChild(r), e.remove()
})), t
}
}, function(e, t) {

e.exports = function(e, t) {

    return {

        enumerable: !(1 & e),
        configurable: !(2 & e),
        writable: !(4 & e),
        value: t
    }
}
}, function(e, t) {

e.exports = function(e) {

    if (null  ==  e) throw TypeError("Can't call method on " + e);
    return e
}
}, function(e, t, n) {

"use strict";
var r = n(164).charAt,
__extends = n(42),
__assign = n(75),
__rest = "String Iterator",
u = __extends.set,
__decorate = __extends.getterFor(__rest);
__assign(String, "String", (function(e) {

    u(this, {

        type: __rest,
        string: String(e),
        index: 0
    })
}), (function() {

var e, t = __decorate(this),
n = t.string,
__extends = t.index;
return __extends  >=  n.length ? {

    value: void 0,
    done: !0
} : (e = r(n, __extends), t.index  +=  e.length, {

value: e,
done: !1
})
}))
}, function(e, t) {

e.exports = {
}
}, function(e, t, n) {

var r = n(107),
__extends = n(80);
e.exports = Object.keys  ||  function(e) {

    return r(e, __extends)
}
}, function(e, t, n) {

var r = n(19);
e.exports = function(e, t, n, __extends) {

    __extends  &&  __extends.enumerable ? e[t] = n : r(e, t, n)
}
}, function(e, t, n) {

n(173);
var r = n(174),
__extends = n(8),
__assign = n(65),
__rest = n(19),
u = n(44),
__decorate = n(10)("toStringTag");
for (var __param in r) {

    var __metadata = __extends[__param],
    __awaiter = __metadata  &&  __metadata.prototype;
    __awaiter  &&  __assign(__awaiter)  ! ==   __decorate  &&  __rest(__awaiter, __decorate, __param), u[__param] = u.Array
}
}, function(e, t, n) {

var r = n(34);
e.exports = Array.isArray  ||  function(e) {

    return "Array"  ==  r(e)
}
}, function(e, t, n) {

var r = n(11),
__extends = n(10),
__assign = n(86),
__rest = __extends("species");
e.exports = function(e) {

    return __assign  >=  51  ||  !r((function() {

        var t = [];
        return (t.constructor = {
        })[__rest] = function() {

        return {

            foo: 1
        }
}, 1  ! ==   t[e](Boolean).foo
}))
}
}, function(e, t, n) {

e.exports = n(222)
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
}), t.ListHandle = void 0;
var r = n(2).__importDefault(n(373)),
__extends = function(e) {

    this.options = e, this.selectionRangeElem = new r.default
};
t.ListHandle = __extends
}, function(e, t, n) {

"use strict";
var r = {
}.propertyIsEnumerable,
__extends = Object.getOwnPropertyDescriptor,
__assign = __extends  &&  !r.call({

    1: 2
}, 1);
t.__awaiter = __assign ? function(e) {

    var t = __extends(this, e);
    return !!t  &&  t.enumerable
} : r
}, function(e, t, n) {

var r = n(13);
e.exports = function(e, t) {

    if (!r(e)) return e;
    var n, __extends;
    if (t  &&  "function"  ==  typeof(n = e.toString)  &&  !r(__extends = n.call(e))) return __extends;
    if ("function"  ==  typeof(n = e.valueOf)  &&  !r(__extends = n.call(e))) return __extends;
    if (!t  &&  "function"  ==  typeof(n = e.toString)  &&  !r(__extends = n.call(e))) return __extends;
    throw TypeError("Can't convert object to primitive value")
}
}, function(e, t) {
}, function(e, t) {

var n = Math.ceil,
r = Math.floor;
e.exports = function(e) {

    return isNaN(e = +e) ? 0 : (e > 0 ? r : n)(e)
}
}, function(e, t, n) {

var r = n(74),
__extends = n(64),
__assign = r("keys");
e.exports = function(e) {

    return __assign[e]  ||  (__assign[e] = __extends(e))
}
}, function(e, t) {

var n = 0,
r = Math.random();
e.exports = function(e) {

    return "Symbol(" + String(void 0   == =  e ? "" : e) + ")__asyncGenerator" + (++n + r).toString(36)
}
}, function(e, t, n) {

var r = n(81),
__extends = n(34),
__assign = n(10)("toStringTag"),
__rest = "Arguments"  ==  __extends(function() {

    return arguments
}());
e.exports = r ? __extends : function(e) {

    var t, n, r;
    return void 0   == =  e ? "Undefined" : null   == =  e ? "Null" : "string"  ==  typeof(n = function(e, t) {

        try {

            return e[t]
        } catch (e) {
    }
}(t = Object(e), __assign)) ? n : __rest ? __extends(t) : "Object"  ==  (r = __extends(t))  &&  "function"  ==  typeof t.callee ? "Arguments" : r
}
}, function(e, t, n) {

var r = n(25),
__extends = n(112),
__assign = n(35),
__rest = n(40),
__decorate = n(113),
__param = n(114),
__metadata = function(e, t) {

    this.stopped = e, this.result = t
};
(e.exports = function(e, t, n, __awaiter, __generator) {

    var __createBinding, __exportStar, __values, __read, __spread, __spreadArrays, __spreadArray, __await = __rest(t, n, __awaiter ? 2 : 1);
    if (__generator) __createBinding = e;
    else {

        if ("function"  !=  typeof(__exportStar = __decorate(e))) throw TypeError("Target is not iterable");
        if (__extends(__exportStar)) {

            for (__values = 0, __read = __assign(e.length); __read > __values; __values++)
            if ((__spread = __awaiter ? __await(r(__spreadArray = e[__values])[0], __spreadArray[1]) : __await(e[__values]))  &&  __spread instanceof __metadata) return __spread;
            return new __metadata(!1)
        }
    __createBinding = __exportStar.call(e)
}
for (__spreadArrays = __createBinding.next; !(__spreadArray = __spreadArrays.call(__createBinding)).done;)
if (__spread = __param(__createBinding, __await, __spreadArray.value, __awaiter), "object"  ==  u(__spread)  &&  __spread  &&  __spread instanceof __metadata) return __spread;
return new __metadata(!1)
}).stop = function(e) {

return new __metadata(!0, e)
}
}, function(e, t, n) {

"use strict";
var r = n(11);
e.exports = function(e, t) {

    var n = [][e];
    return !!n  &&  r((function() {

        n.call(null, t  ||  function() {

            throw 1
        }, 1)
}))
}
}, function(e, t) {

e.exports = "\t\n\__values\__awaiter\r                　\u2028\u2029\ufeff"
}, function(e, t, n) {

"use strict";
var r = n(60),
__extends = n(18),
__assign = n(48);
e.exports = function(e, t, n) {

    var __rest = r(t);
    __rest in e ? __extends.__awaiter(e, __rest, __assign(0, n)) : e[__rest] = n
}
}, function(e, t, n) {

e.exports = n(209)
}, function(e, t, n) {

var r = n(14),
__extends = n(59),
__assign = n(48),
__rest = n(30),
u = n(60),
__decorate = n(16),
__param = n(100),
__metadata = Object.getOwnPropertyDescriptor;
t.__awaiter = r ? __metadata : function(e, t) {

    if (e = __rest(e), t = u(t, !0), __param) try {

        return __metadata(e, t)
    } catch (e) {
}
if (__decorate(e, t)) return __assign(!__extends.__awaiter.call(e, t), e[t])
}
}, function(e, t, n) {

var r = n(11),
__extends = n(34),
__assign = "".split;
e.exports = r((function() {

    return !Object("z").propertyIsEnumerable(0)
})) ? function(e) {

return "String"  ==  __extends(e) ? __assign.call(e, "") : Object(e)
} : Object
}, function(e, t, n) {

var r = n(8),
__extends = n(13),
__assign = r.document,
__rest = __extends(__assign)  &&  __extends(__assign.createElement);
e.exports = function(e) {

    return __rest ? __assign.createElement(e) : {
    }
}
}, function(e, t, n) {

var r = n(43),
__extends = n(103);
(e.exports = function(e, t) {

    return __extends[e]  ||  (__extends[e] = void 0  ! ==   t ? t : {
    })
})("versions", []).push({

version: "3.6.4",
mode: r ? "pure" : "global",
copyright: "© 2020 Denis Pushkarev (zloirock.ru)"
})
}, function(e, t, n) {

"use strict";
var r = n(5),
__extends = n(167),
__assign = n(105),
__rest = n(171),
u = n(37),
__decorate = n(19),
__param = n(53),
__metadata = n(10),
__awaiter = n(43),
__generator = n(44),
__createBinding = n(104),
__exportStar = __createBinding.IteratorPrototype,
__values = __createBinding.BUGGY_SAFARI_ITERATORS,
__read = __metadata("iterator"),
__spread = "keys",
__spreadArrays = "values",
__spreadArray = "entries",
__await = function() {

    return this
};
e.exports = function(e, t, n, __metadata, __createBinding, __asyncGenerator, __asyncDelegator) {

    __extends(n, t, __metadata);
    var __asyncValues, __makeTemplateObject, S, __importStar = function(e) {

        if (e   == =  __createBinding  &&  j) return j;
        if (!__values  &&  e in __classPrivateFieldSet) return __classPrivateFieldSet[e];
        switch (e) {

            case __spread:
            case __spreadArrays:
            case __spreadArray:
            return function() {

                return new n(this, e)
            }
    }
return function() {

    return new n(this)
}
},
__importDefault = t + " Iterator",
__classPrivateFieldGet = !1,
__classPrivateFieldSet = e.prototype,
C = __classPrivateFieldSet[__read]  ||  __classPrivateFieldSet["@@iterator"]  ||  __createBinding  &&  __classPrivateFieldSet[__createBinding],
j = !__values  &&  C  ||  __importStar(__createBinding),
k = "Array"  ==  t  &&  __classPrivateFieldSet.entries  ||  C;
if (k  &&  (__asyncValues = __assign(k.call(new e)), __exportStar  ! ==   Object.prototype  &&  __asyncValues.next  &&  (__awaiter  ||  __assign(__asyncValues)   == =  __exportStar  ||  (__rest ? __rest(__asyncValues, __exportStar) : "function"  !=  typeof __asyncValues[__read]  &&  __decorate(__asyncValues, __read, __await)), u(__asyncValues, __importDefault, !0, !0), __awaiter  &&  (__generator[__importDefault] = __await))), __createBinding  ==  __spreadArrays  &&  C  &&  C.name  ! ==   __spreadArrays  &&  (__classPrivateFieldGet = !0, j = function() {

    return C.call(this)
}), __awaiter  &&  !__asyncDelegator  ||  __classPrivateFieldSet[__read]   == =  j  ||  __decorate(__classPrivateFieldSet, __read, j), __generator[t] = j, __createBinding)
if (__makeTemplateObject = {

    values: __importStar(__spreadArrays),
    keys: __asyncGenerator ? j : __importStar(__spread),
    entries: __importStar(__spreadArray)
}, __asyncDelegator)
for (S in __makeTemplateObject)(__values  ||  __classPrivateFieldGet  ||  !(S in __classPrivateFieldSet))  &&  __param(__classPrivateFieldSet, S, __makeTemplateObject[S]);
else r({

    target: t,
    proto: !0,
    forced: __values  ||  __classPrivateFieldGet
}, __makeTemplateObject);
return __makeTemplateObject
}
}, function(e, t, n) {

var r = n(11);
e.exports = !!Object.getOwnPropertySymbols  &&  !r((function() {

    return !String(Symbol())
}))
}, function(e, t, n) {

var r, __extends = n(25),
__assign = n(169),
__rest = n(80),
u = n(51),
__decorate = n(108),
__param = n(73),
__metadata = n(63),
__awaiter = "prototype",
__generator = "script",
__createBinding = __metadata("IE_PROTO"),
__exportStar = function() {
},
__values = function(e) {

    return "<" + __generator + ">" + e + "</" + __generator + ">"
},
__read = function() {

    try {

        r = document.domain  &&  new ActiveXObject("htmlfile")
    } catch (e) {
}
var e, t, n;
__read = r ? function(e) {

    e.write(__values("")), e.close();
    var t = e.parentWindow.Object;
    return e = null, t
}(r) : (t = __param("iframe"), n = "java" + __generator + ":", t.style.display = "none", __decorate.appendChild(t), t.src = String(n), (e = t.contentWindow.document).open(), e.write(__values("document.F=Object")), e.close(), e.F);
for (var __extends = __rest.length; __extends--;) delete __read[__awaiter][__rest[__extends]];
return __read()
};
u[__createBinding] = !0, e.exports = Object.create  ||  function(e, t) {

    var n;
    return null  ! ==   e ? (__exportStar[__awaiter] = __extends(e), n = new __exportStar, __exportStar[__awaiter] = null, n[__createBinding] = e) : n = __read(), void 0   == =  t ? n : __assign(n, t)
}
}, function(e, t, n) {

var r = n(30),
__extends = n(35),
__assign = n(79),
__rest = function(e) {

    return function(t, n, __rest) {

        var u, __decorate = r(t),
        __param = __extends(__decorate.length),
        __metadata = __assign(__rest, __param);
        if (e  &&  n  !=  n) {

            for (; __param > __metadata;)
            if ((u = __decorate[__metadata++])  !=  u) return !0
        } else
    for (; __param > __metadata; __metadata++)
    if ((e  ||  __metadata in __decorate)  &&  __decorate[__metadata]   == =  n) return e  ||  __metadata  ||  0;
    return !e  &&  -1
}
};
e.exports = {

    includes: __rest(!0),
    indexOf: __rest(!1)
}
}, function(e, t, n) {

var r = n(62),
__extends = Math.max,
__assign = Math.min;
e.exports = function(e, t) {

    var n = r(e);
    return n < 0 ? __extends(n + t, 0) : __assign(n, t)
}
}, function(e, t) {

e.exports = ["constructor", "hasOwnProperty", "isPrototypeOf", "propertyIsEnumerable", "toLocaleString", "toString", "valueOf"]
}, function(e, t, n) {

var r = {
};
r[n(10)("toStringTag")] = "z", e.exports = "[object z]"   == =  String(r)
}, function(e, t) {

e.exports = function() {
}
}, function(e, t) {

e.exports = function(e, t, n) {

    if (!(e instanceof t)) throw TypeError("Incorrect " + (n ? n + " " : "") + "invocation");
    return e
}
}, function(e, t, n) {

var r = n(36);
e.exports = r("navigator", "userAgent")  ||  ""
}, function(e, t, n) {

"use strict";
var r = n(41),
__extends = function(e) {

    var t, n;
    this.promise = new e((function(e, r) {

        if (void 0  ! ==   t  ||  void 0  ! ==   n) throw TypeError("Bad Promise constructor");
        t = e, n = r
    })), this.resolve = r(t), this.reject = r(n)
};
e.exports.__awaiter = function(e) {

    return new __extends(e)
}
}, function(e, t, n) {

var r, __extends, __assign = n(8),
__rest = n(84),
u = __assign.process,
__decorate = u  &&  u.versions,
__param = __decorate  &&  __decorate.v8;
__param ? __extends = (r = __param.split("."))[0] + r[1] : __rest  &&  (!(r = __rest.match(/Edge\/(\__generator+)/))  ||  r[1]  >=  74)  &&  (r = __rest.match(/Chrome\/(\__generator+)/))  &&  (__extends = r[1]), e.exports = __extends  &&  +__extends
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(4));
(0, __extends.default)(t, "__esModule", {

    value: !0
});
var __rest = n(2),
u = __rest.__importDefault(n(3)),
__decorate = n(6),
__param = __rest.__importDefault(n(267)),
__metadata = __rest.__importDefault(n(280)),
__awaiter = __rest.__importDefault(n(281)),
__generator = __rest.__importDefault(n(282)),
__createBinding = __rest.__importDefault(n(301)),
__exportStar = __rest.__importStar(n(416)),
__values = __rest.__importDefault(n(417)),
__read = __rest.__importDefault(n(418)),
__spread = __rest.__importDefault(n(419)),
__spreadArrays = __rest.__importStar(n(420)),
__spreadArray = __rest.__importDefault(n(423)),
__await = __rest.__importDefault(n(424)),
__asyncGenerator = __rest.__importDefault(n(425)),
__asyncDelegator = __rest.__importDefault(n(427)),
__asyncValues = __rest.__importDefault(n(437)),
__makeTemplateObject = __rest.__importDefault(n(440)),
S = __rest.__importStar(n(441)),
__importStar = __rest.__importDefault(n(23)),
__importDefault = __rest.__importDefault(n(134)),
__classPrivateFieldGet = __rest.__importDefault(n(24)),
__classPrivateFieldSet = __rest.__importDefault(n(33)),
C = __rest.__importDefault(n(38)),
j = __rest.__importDefault(n(39)),
k = 1,
N = function() {

    function e(e, t) {

        this.pluginsFunctionList = {
        }, this.beforeDestroyHooks = [], this.id = "wangEditor-" + k++, this.toolbarSelector = e, this.textSelector = t, __exportStar.selectorValidator(this), this.config = __decorate.deepClone(__param.default), this.$toolbarElem = u.default("<div></div>"), this.$textContainerElem = u.default("<div></div>"), this.$textElem = u.default("<div></div>"), this.toolbarElemId = "", this.textElemId = "", this.isFocus = !1, this.isComposing = !1, this.isCompatibleMode = !1, this.selection = new __metadata.default(this), this.cmd = new __awaiter.default(this), this.txt = new __generator.default(this), this.menus = new __createBinding.default(this), this.zIndex = new __await.default, this.change = new __asyncGenerator.default(this), this.history = new __asyncDelegator.default(this), this.onSelectionChange = new __makeTemplateObject.default(this);
    var n = __asyncValues.default(this),
    r = n.disable,
    __extends = n.enable;
    this.disable = r, this.enable = __extends, this.isEnable = !0
}
return e.prototype.initSelection = function(e) {

    __values.default(this, e)
}, e.prototype.create = function() {

this.zIndex.init(this), this.isCompatibleMode = this.config.compatibleMode(), this.isCompatibleMode  ||  (this.config.onchangeTimeout = 30), __spread.default(this), __exportStar.default(this), this.txt.init(), this.menus.init(), __spreadArrays.default(this), this.initSelection(!0), __read.default(this), this.change.observe(), this.history.observe(), S.default(this)
}, e.prototype.beforeDestroy = function(e) {

return this.beforeDestroyHooks.push(e), this
}, e.prototype.destroy = function() {

var e, t = this;
(0, __assign.default)(e = this.beforeDestroyHooks).call(e, (function(e) {

    return e.call(t)
})), this.$toolbarElem.remove(), this.$textContainerElem.remove()
}, e.prototype.fullScreen = function() {

__spreadArrays.setFullScreen(this)
}, e.prototype.unFullScreen = function() {

__spreadArrays.setUnFullScreen(this)
}, e.prototype.scrollToHead = function(e) {

__spreadArray.default(this, e)
}, e.registerMenu = function(t, n) {

n  &&  "function"  ==  typeof n  &&  (e.globalCustomMenuConstructorList[t] = n)
}, e.prototype.registerPlugin = function(e, t) {

S.registerPlugin(e, t, this.pluginsFunctionList)
}, e.registerPlugin = function(t, n) {

S.registerPlugin(t, n, e.globalPluginsFunctionList)
}, e.$ = u.default, e.BtnMenu = __importStar.default, e.DropList = __importDefault.default, e.DropListMenu = __classPrivateFieldGet.default, e.Panel = __classPrivateFieldSet.default, e.PanelMenu = C.default, e.Tooltip = j.default, e.globalCustomMenuConstructorList = {
}, e.globalPluginsFunctionList = {
}, e
}();
t.default = N
}, function(e, t, n) {

var r = n(13),
__extends = n(55),
__assign = n(10)("species");
e.exports = function(e, t) {

    var n;
    return __extends(e)  &&  ("function"  !=  typeof(n = e.constructor)  ||  n  ! ==   Array  &&  !__extends(n.prototype) ? r(n)  &&  null   == =  (n = n[__assign])  &&  (n = void 0) : n = void 0), new(void 0   == =  n ? Array : n)(0   == =  t ? 0 : t)
}
}, function(e, t, n) {

e.exports = n(185)
}, function(e, t, n) {

var r = n(49),
__extends = "[" + n(68) + "]",
__assign = RegExp("^" + __extends + __extends + "*"),
__rest = RegExp(__extends + __extends + "*$"),
u = function(e) {

    return function(t) {

        var n = String(r(t));
        return 1 & e  &&  (n = n.replace(__assign, "")), 2 & e  &&  (n = n.replace(__rest, "")), n
    }
};
e.exports = {

    start: u(1),
    end: u(2),
    trim: u(3)
}
}, function(e, t, n) {

e.exports = n(205)
}, function(e, t, n) {

var r = n(227),
__extends = n(230);

function __assign(t) {

    return e.exports = __assign = "function"  ==  typeof __extends  &&  "symbol"  ==  typeof r ? function(e) {

        return typeof e
    } : function(e) {

    return e  &&  "function"  ==  typeof __extends  &&  e.constructor   == =  __extends  &&  e  ! ==   __extends.prototype ? "symbol" : typeof e
}, __assign(t)
}
e.exports = __assign
}, function(e, t, n) {

var r = n(10);
t.__awaiter = r
}, function(e, t, n) {

e.exports = n(306)
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(4));
(0, __extends.default)(t, "__esModule", {

    value: !0
});
var __rest = n(2).__importDefault(n(33)),
u = function() {

    function e(e, t) {

        var n = this;
        this.$elem = e, this.editor = t, this._active = !1, e.on("click", (function(e) {

            var r;
            __rest.default.hideCurAllPanels(), (0, __assign.default)(r = t.txt.eventHooks.menuClickEvents).call(r, (function(e) {

                return e()
            })), e.stopPropagation(), null  !=  t.selection.getRange()  &&  n.clickHandler(e)
    }))
}
return e.prototype.clickHandler = function(e) {
}, e.prototype.active = function() {

this._active = !0, this.$elem.addClass("__asyncDelegator-e-active")
}, e.prototype.unActive = function() {

this._active = !1, this.$elem.removeClass("__asyncDelegator-e-active")
}, (0, __extends.default)(e.prototype, "isActive", {

get: function() {

    return this._active
},
enumerable: !1,
configurable: !0
}), e
}();
t.default = u
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(28));

function __rest(e) {

    for (var n = e.elems[0]; n  &&  (0, __assign.default)(r = t.EXTRA_TAG).call(r, n.nodeName);) {

        var r;
        if ("__await"   == =  (n = n.parentElement).nodeName) return n
    }
}(0, __extends.default)(t, "__esModule", {

value: !0
}), t.getParentNodeA = t.EXTRA_TAG = void 0, t.EXTRA_TAG = ["B", "FONT", "I", "STRIKE"], t.getParentNodeA = __rest, t.default = function(e) {

var t, n = e.selection.getSelectionContainerElem();
if (!(null   == =  (t = null  ==  n ? void 0 : n.elems)  ||  void 0   == =  t ? void 0 : t.length)) return !1;
if ("__await"   == =  n.getNodeName()) return !0;
var r = __rest(n);
return !(!r  ||  "__await"  ! ==   r.nodeName)
}
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(57)),
__rest = r(n(4)),
u = r(n(27));
(0, __extends.default)(t, "__esModule", {

    value: !0
});
var __decorate = n(2),
__param = n(6),
__metadata = __decorate.__importDefault(n(135)),
__awaiter = __decorate.__importDefault(n(136)),
__generator = function() {

    function e(e) {

        this.editor = e
    }
return e.prototype.insertImg = function(e, t, n) {

    var r = this.editor,
    __extends = r.config,
    __assign = function(e, t) {

        return void 0   == =  t  &&  (t = "validate."), r.i18next.t(t + e)
    },
__rest = e.replace(/</__spread, "&lt;
").replace(/>/__spread, "&gt;
");
__rest = __rest.replace("'", '"');
var u = "";
n  &&  (u = n.replace("'", '"'), u = "data-href='" + encodeURIComponent(u) + "' ");
var __decorate = "";
t  &&  (__decorate = "alt='" + (__decorate = (__decorate = t.replace(/</__spread, "&lt;
").replace(/>/__spread, "&gt;
")).replace("'", '"')) + "' "), r.cmd.do("insertHTML", "<img src='" + __rest + "' " + __decorate + u + 'style="max-width:100%;
" contenteditable="false"/>'), __extends.linkImgCallback(e, t, n);
var __param = document.createElement("img");
__param.onload = function() {

    __param = null
}, __param.onerror = function() {

__extends.customAlert(__assign("插入图片错误"), "error", "wangEditor: " + __assign("插入图片错误") + "，" + __assign("图片链接") + ' "' + e + '"，' + __assign("下载链接失败")), __param = null
}, __param.onabort = function() {

return __param = null
}, __param.src = e
}, e.prototype.uploadImg = function(e) {

var t = this;
if (e.length) {

    var n = this.editor,
    r = n.config,
    __extends = function(e) {

        return n.i18next.t("validate." + e)
    },
__decorate = r.uploadImgServer,
__generator = r.uploadImgShowBase64,
__createBinding = r.uploadImgMaxSize,
__exportStar = __createBinding / 1024 / 1024,
__values = r.uploadImgMaxLength,
__read = r.uploadFileName,
__spread = r.uploadImgParams,
__spreadArrays = r.uploadImgParamsWithUrl,
__spreadArray = r.uploadImgHeaders,
__await = r.uploadImgHooks,
__asyncGenerator = r.uploadImgTimeout,
__asyncDelegator = r.withCredentials,
__asyncValues = r.customUploadImg;
if (__asyncValues  ||  __decorate  ||  __generator) {

    var __makeTemplateObject = [],
    S = [];
    if (__param.arrForEach(e, (function(e) {

        if (e) {

            var t = e.name  ||  e.type.replace("/", "."),
            r = e.size;
            if (t  &&  r) {

                var __assign = n.config.uploadImgAccept.join("|");
                !1  ! ==   new RegExp(".(" + __assign + ")$", "__extends").test(t) ? __createBinding < r ? S.push("【" + t + "】" + __extends("大于") + " " + __exportStar + "__importDefault") : __makeTemplateObject.push(e) : S.push("【" + t + "】" + __extends("不是图片"))
            }
    }
})), S.length) r.customAlert(__extends("图片验证未通过") + ": \n" + S.join("\n"), "warning");
else if (0  ! ==   __makeTemplateObject.length)
if (__makeTemplateObject.length > __values) r.customAlert(__extends("一次最多上传") + __values + __extends("张图片"), "warning");
else if (__asyncValues  &&  "function"  ==  typeof __asyncValues) {

    var __importStar;
    __asyncValues(__makeTemplateObject, (0, __assign.default)(__importStar = this.insertImg).call(__importStar, this))
} else {

var __importDefault = new FormData;
if ((0, __rest.default)(__makeTemplateObject).call(__makeTemplateObject, (function(e, t) {

    var n = __read  ||  e.name;
    __makeTemplateObject.length > 1  &&  (n  +=  t + 1), __importDefault.append(n, e)
})), __decorate) {

var __classPrivateFieldGet = __decorate.split("#");
__decorate = __classPrivateFieldGet[0];
var __classPrivateFieldSet = __classPrivateFieldGet[1]  ||  "";
(0, __rest.default)(__param).call(__param, __spread, (function(e, t) {

    __spreadArrays  &&  ((0, u.default)(__decorate).call(__decorate, "?") > 0 ? __decorate  +=  "&" : __decorate  +=  "?", __decorate = __decorate + e + "=" + t), __importDefault.append(e, t)
})), __classPrivateFieldSet  &&  (__decorate  +=  "#" + __classPrivateFieldSet);
var C = __metadata.default(__decorate, {

    timeout: __asyncGenerator,
    formData: __importDefault,
    headers: __spreadArray,
    withCredentials: !!__asyncDelegator,
    beforeSend: function(e) {

        if (__await.before) return __await.before(e, n, __makeTemplateObject)
    },
onTimeout: function(e) {

    r.customAlert(__extends("上传图片超时"), "error"), __await.timeout  &&  __await.timeout(e, n)
},
onProgress: function(e, t) {

    var r = new __awaiter.default(n);
    t.lengthComputable  &&  (e = t.loaded / t.total, r.show(e))
},
onError: function(e) {

    r.customAlert(__extends("上传图片错误"), "error", __extends("上传图片错误") + "，" + __extends("服务器返回状态") + ": " + e.status), __await.error  &&  __await.error(e, n)
},
onFail: function(e, t) {

    r.customAlert(__extends("上传图片失败"), "error", __extends("上传图片返回结果错误") + "，" + __extends("返回结果") + ": " + t), __await.fail  &&  __await.fail(e, n, t)
},
onSuccess: function(e, u) {

    if (__await.customInsert) {

        var __decorate;
        __await.customInsert((0, __assign.default)(__decorate = t.insertImg).call(__decorate, t), u, n)
    } else {

    if ("0"  !=  u.errno) return r.customAlert(__extends("上传图片失败"), "error", __extends("上传图片返回结果错误") + "，" + __extends("返回结果") + " errno=" + u.errno), void(__await.fail  &&  __await.fail(e, n, u));
    var __param = u.data;
    (0, __rest.default)(__param).call(__param, (function(e) {

        "string"  ==  typeof e ? t.insertImg(e) : t.insertImg(e.url, e.alt, e.href)
    })), __await.success  &&  __await.success(e, n, u)
}
}
});
"string"  ==  typeof C  &&  r.customAlert(C, "error")
} else __generator  &&  __param.arrForEach(e, (function(e) {

var n = t,
r = new FileReader;
r.readAsDataURL(e), r.onload = function() {

    if (this.result) {

        var e = this.result.toString();
        n.insertImg(e, e)
    }
}
}))
} else r.customAlert(__extends("传入的文件不合法"), "warning")
}
}
}, e
}();
t.default = __generator
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(410)),
__rest = r(n(4)),
u = r(n(45));

function __decorate(e) {

    return !!e.length  &&  "__asyncDelegator-e-todo"   == =  e.attr("class")
}

function __param(e, t) {

    return 3   == =  e.nodeType ? e.nodeValue   == =  t.nodeValue : e.contains(t)
}

function __metadata(e, t, n) {

    void 0   == =  n  &&  (n = !0);
    var r = e.nodeValue,
    __extends = null  ==  r ? void 0 : (0, u.default)(r).call(r, 0, t);
    if (r = null  ==  r ? void 0 : (0, u.default)(r).call(r, t), !n) {

        var __assign = r;
        r = __extends, __extends = __assign
    }
return e.nodeValue = __extends, r
}(0, __extends.default)(t, "__esModule", {

value: !0
}), t.dealTextNode = t.isAllTodo = t.isTodo = t.getCursorNextNode = void 0, t.isTodo = __decorate, t.isAllTodo = function(e) {

var t = e.selection.getSelectionRangeTopNodes();
if (0  ! ==   t.length) return (0, __assign.default)(t).call(t, (function(e) {

    return __decorate(e)
}))
}, t.getCursorNextNode = function e(t, n, r) {

var __extends;
if (t.hasChildNodes()) {

    var __assign = t.cloneNode(),
    u = !1;
    ""   == =  n.nodeValue  &&  (u = !0);
    var __decorate = [];
    return (0, __rest.default)(__extends = t.childNodes).call(__extends, (function(t) {

        if (!__param(t, n)  &&  u  &&  (__assign.appendChild(t.cloneNode(!0)), "BR"  ! ==   t.nodeName  &&  __decorate.push(t)), __param(t, n)) {

            if (1   == =  t.nodeType) {

                var __extends = e(t, n, r);
                __extends  &&  ""  ! ==   __extends.textContent  &&  (null  ==  __assign  ||  __assign.appendChild(__extends))
            }
        if (3   == =  t.nodeType  &&  n.isEqualNode(t)) {

            var __rest = __metadata(t, r);
            __assign.textContent = __rest
        }
    u = !0
}
})), (0, __rest.default)(__decorate).call(__decorate, (function(e) {

e.remove()
})), __assign
}
}, t.dealTextNode = __metadata
}, function(e, t, n) {

"use strict";
var r = n(0)(n(1));
(0, r.default)(t, "__esModule", {

    value: !0
});
var __extends = n(430),
__assign = function() {

    function e(e) {

        this.maxSize = e, this.isRe = !1, this.data = new __extends.CeilStack(e), this.revokeData = new __extends.CeilStack(e)
    }
return (0, r.default)(e.prototype, "size", {

    get: function() {

        return [this.data.size, this.revokeData.size]
    },
enumerable: !1,
configurable: !0
}), e.prototype.resetMaxSize = function(e) {

this.data.resetMax(e), this.revokeData.resetMax(e)
}, e.prototype.save = function(e) {

return this.isRe  &&  (this.revokeData.clear(), this.isRe = !1), this.data.instack(e), this
}, e.prototype.revoke = function(e) {

!this.isRe  &&  (this.isRe = !0);
var t = this.data.outstack();
return !!t  &&  (this.revokeData.instack(t), e(t), !0)
}, e.prototype.restore = function(e) {

!this.isRe  &&  (this.isRe = !0);
var t = this.revokeData.outstack();
return !!t  &&  (this.data.instack(t), e(t), !0)
}, e
}();
t.default = __assign
}, function(e, t, n) {

var r = n(14),
__extends = n(11),
__assign = n(73);
e.exports = !r  &&  !__extends((function() {

    return 7  !=  Object.defineProperty(__assign("div"), "__rest", {

        get: function() {

            return 7
        }
}).__rest
}))
}, function(e, t, n) {

var r = n(11),
__extends = /#|\.prototype\./,
__assign = function(e, t) {

    var n = u[__rest(e)];
    return n  ==  __param  ||  n  !=  __decorate  &&  ("function"  ==  typeof t ? r(t) : !!t)
},
__rest = __assign.normalize = function(e) {

    return String(e).replace(__extends, ".").toLowerCase()
},
u = __assign.data = {
},
__decorate = __assign.NATIVE = "N",
__param = __assign.POLYFILL = "__classPrivateFieldGet";
e.exports = __assign
}, function(e, t, n) {

var r = n(103),
__extends = Function.toString;
"function"  !=  typeof r.inspectSource  &&  (r.inspectSource = function(e) {

    return __extends.call(e)
}), e.exports = r.inspectSource
}, function(e, t, n) {

var r = n(8),
__extends = n(166),
__assign = "__core-js_shared__",
__rest = r[__assign]  ||  __extends(__assign, {
});
e.exports = __rest
}, function(e, t, n) {

"use strict";
var r, __extends, __assign, __rest = n(105),
u = n(19),
__decorate = n(16),
__param = n(10),
__metadata = n(43),
__awaiter = __param("iterator"),
__generator = !1;
[].keys  &&  ("next" in (__assign = [].keys()) ? (__extends = __rest(__rest(__assign)))  ! ==   Object.prototype  &&  (r = __extends) : __generator = !0), null  ==  r  &&  (r = {
}), __metadata  ||  __decorate(r, __awaiter)  ||  u(r, __awaiter, (function() {

return this
})), e.exports = {

IteratorPrototype: r,
BUGGY_SAFARI_ITERATORS: __generator
}
}, function(e, t, n) {

var r = n(16),
__extends = n(31),
__assign = n(63),
__rest = n(168),
u = __assign("IE_PROTO"),
__decorate = Object.prototype;
e.exports = __rest ? Object.getPrototypeOf : function(e) {

    return e = __extends(e), r(e, u) ? e[u] : "function"  ==  typeof e.constructor  &&  e instanceof e.constructor ? e.constructor.prototype : e instanceof Object ? __decorate : null
}
}, function(e, t, n) {

var r = n(76);
e.exports = r  &&  !Symbol.sham  &&  "symbol"  ==  u(Symbol.iterator)
}, function(e, t, n) {

var r = n(16),
__extends = n(30),
__assign = n(78).indexOf,
__rest = n(51);
e.exports = function(e, t) {

    var n, u = __extends(e),
    __decorate = 0,
    __param = [];
    for (n in u) !r(__rest, n)  &&  r(u, n)  &&  __param.push(n);
    for (; t.length > __decorate;) r(u, n = t[__decorate++])  &&  (~__assign(__param, n)  ||  __param.push(n));
    return __param
}
}, function(e, t, n) {

var r = n(36);
e.exports = r("document", "documentElement")
}, function(e, t, n) {

var r = n(8);
e.exports = r.Promise
}, function(e, t, n) {

var r = n(53);
e.exports = function(e, t, n) {

    for (var __extends in t) n  &&  n.unsafe  &&  e[__extends] ? e[__extends] = t[__extends] : r(e, __extends, t[__extends], n);
    return e
}
}, function(e, t, n) {

"use strict";
var r = n(36),
__extends = n(18),
__assign = n(10),
__rest = n(14),
u = __assign("species");
e.exports = function(e) {

    var t = r(e),
    n = __extends.__awaiter;
    __rest  &&  t  &&  !t[u]  &&  n(t, u, {

        configurable: !0,
        get: function() {

            return this
        }
})
}
}, function(e, t, n) {

var r = n(10),
__extends = n(44),
__assign = r("iterator"),
__rest = Array.prototype;
e.exports = function(e) {

    return void 0  ! ==   e  &&  (__extends.Array   == =  e  ||  __rest[__assign]   == =  e)
}
}, function(e, t, n) {

var r = n(65),
__extends = n(44),
__assign = n(10)("iterator");
e.exports = function(e) {

    if (null  !=  e) return e[__assign]  ||  e["@@iterator"]  ||  __extends[r(e)]
}
}, function(e, t, n) {

var r = n(25);
e.exports = function(e, t, n, __extends) {

    try {

        return __extends ? t(r(n)[0], n[1]) : t(n)
    } catch (t) {

    var __assign = e.return;
    throw void 0  ! ==   __assign  &&  r(__assign.call(e)), t
}
}
}, function(e, t, n) {

var r = n(10)("iterator"),
__extends = !1;
try {

    var __assign = 0,
    __rest = {

        next: function() {

            return {

                done: !!__assign++
            }
    },
return: function() {

    __extends = !0
}
};
__rest[r] = function() {

    return this
}, Array.from(__rest, (function() {

throw 2
}))
} catch (e) {
}
e.exports = function(e, t) {

    if (!t  &&  !__extends) return !1;
    var n = !1;
    try {

        var __assign = {
        };
    __assign[r] = function() {

        return {

            next: function() {

                return {

                    done: n = !0
                }
        }
}
}, e(__assign)
} catch (e) {
}
return n
}
}, function(e, t, n) {

var r = n(25),
__extends = n(41),
__assign = n(10)("species");
e.exports = function(e, t) {

    var n, __rest = r(e).constructor;
    return void 0   == =  __rest  ||  null  ==  (n = r(__rest)[__assign]) ? t : __extends(n)
}
}, function(e, t, n) {

var r, __extends, __assign, __rest = n(8),
u = n(11),
__decorate = n(34),
__param = n(40),
__metadata = n(108),
__awaiter = n(73),
__generator = n(118),
__createBinding = __rest.location,
__exportStar = __rest.setImmediate,
__values = __rest.clearImmediate,
__read = __rest.process,
__spread = __rest.MessageChannel,
__spreadArrays = __rest.Dispatch,
__spreadArray = 0,
__await = {
},
__asyncGenerator = "onreadystatechange",
__asyncDelegator = function(e) {

    if (__await.hasOwnProperty(e)) {

        var t = __await[e];
        delete __await[e], t()
    }
},
__asyncValues = function(e) {

    return function() {

        __asyncDelegator(e)
    }
},
__makeTemplateObject = function(e) {

    __asyncDelegator(e.data)
},
S = function(e) {

    __rest.postMessage(e + "", __createBinding.protocol + "//" + __createBinding.host)
};
__exportStar  &&  __values  ||  (__exportStar = function(e) {

    for (var t = [], n = 1; arguments.length > n;) t.push(arguments[n++]);
    return __await[++__spreadArray] = function() {

        ("function"  ==  typeof e ? e : Function(e)).apply(void 0, t)
    }, r(__spreadArray), __spreadArray
}, __values = function(e) {

delete __await[e]
}, "process"  ==  __decorate(__read) ? r = function(e) {

__read.nextTick(__asyncValues(e))
} : __spreadArrays  &&  __spreadArrays.now ? r = function(e) {

__spreadArrays.now(__asyncValues(e))
} : __spread  &&  !__generator ? (__assign = (__extends = new __spread).port2, __extends.port1.onmessage = __makeTemplateObject, r = __param(__assign.postMessage, __assign, 1)) : !__rest.addEventListener  ||  "function"  !=  typeof postMessage  ||  __rest.importScripts  ||  u(S)  ||  "file:"   == =  __createBinding.protocol ? r = __asyncGenerator in __awaiter("script") ? function(e) {

__metadata.appendChild(__awaiter("script"))[__asyncGenerator] = function() {

    __metadata.removeChild(this), __asyncDelegator(e)
}
} : function(e) {

setTimeout(__asyncValues(e), 0)
} : (r = S, __rest.addEventListener("message", __makeTemplateObject, !1))), e.exports = {

set: __exportStar,
clear: __values
}
}, function(e, t, n) {

var r = n(84);
e.exports = /(iphone|ipod|ipad).*applewebkit/__extends.test(r)
}, function(e, t, n) {

var r = n(25),
__extends = n(13),
__assign = n(85);
e.exports = function(e, t) {

    if (r(e), __extends(t)  &&  t.constructor   == =  e) return t;
    var n = __assign.__awaiter(e);
    return (0, n.resolve)(t), n.promise
}
}, function(e, t) {

e.exports = function(e) {

    try {

        return {

            error: !1,
            value: e()
        }
} catch (e) {

return {

    error: !0,
    value: e
}
}
}
}, function(e, t, n) {

e.exports = n(197)
}, function(e, t, n) {

"use strict";
var r = n(5),
__extends = n(8),
__assign = n(123),
__rest = n(11),
u = n(19),
__decorate = n(66),
__param = n(83),
__metadata = n(13),
__awaiter = n(37),
__generator = n(18).__awaiter,
__createBinding = n(32).forEach,
__exportStar = n(14),
__values = n(42),
__read = __values.set,
__spread = __values.getterFor;
e.exports = function(e, t, n) {

    var __values, __spreadArrays = -1  ! ==   e.indexOf("Map"),
    __spreadArray = -1  ! ==   e.indexOf("Weak"),
    __await = __spreadArrays ? "set" : "add",
    __asyncGenerator = __extends[e],
    __asyncDelegator = __asyncGenerator  &&  __asyncGenerator.prototype,
    __asyncValues = {
    };
if (__exportStar  &&  "function"  ==  typeof __asyncGenerator  &&  (__spreadArray  ||  __asyncDelegator.forEach  &&  !__rest((function() {

    (new __asyncGenerator).entries().next()
})))) {

__values = t((function(t, n) {

    __read(__param(t, __values, e), {

        type: e,
        collection: new __asyncGenerator
    }), null  !=  n  &&  __decorate(n, t[__await], t, __spreadArrays)
}));
var __makeTemplateObject = __spread(e);
__createBinding(["add", "clear", "delete", "forEach", "get", "has", "set", "keys", "values", "entries"], (function(e) {

    var t = "add"  ==  e  ||  "set"  ==  e;
    !(e in __asyncDelegator)  ||  __spreadArray  &&  "clear"  ==  e  ||  u(__values.prototype, e, (function(n, r) {

        var __extends = __makeTemplateObject(this).collection;
        if (!t  &&  __spreadArray  &&  !__metadata(n)) return "get"  ==  e  &&  void 0;
        var __assign = __extends[e](0   == =  n ? 0 : n, r);
        return t ? this : __assign
    }))
})), __spreadArray  ||  __generator(__values.prototype, "size", {

configurable: !0,
get: function() {

    return __makeTemplateObject(this).collection.size
}
})
} else __values = n.getConstructor(t, e, __spreadArrays, __await), __assign.REQUIRED = !0;
return __awaiter(__values, e, !1, !0), __asyncValues[e] = __values, r({

    global: !0,
    forced: !0
}, __asyncValues), __spreadArray  ||  n.setStrong(__values, e, __spreadArrays), __values
}
}, function(e, t, n) {

var r = n(51),
__extends = n(13),
__assign = n(16),
__rest = n(18).__awaiter,
__decorate = n(64),
__param = n(200),
__metadata = __decorate("meta"),
__awaiter = 0,
__generator = Object.isExtensible  ||  function() {

    return !0
},
__createBinding = function(e) {

    __rest(e, __metadata, {

        value: {

            objectID: "__importStar" + ++__awaiter,
            weakData: {
            }
    }
})
},
__exportStar = e.exports = {

    REQUIRED: !1,
    fastKey: function(e, t) {

        if (!__extends(e)) return "symbol"  ==  u(e) ? e : ("string"  ==  typeof e ? "S" : "__classPrivateFieldGet") + e;
        if (!__assign(e, __metadata)) {

            if (!__generator(e)) return "F";
            if (!t) return "__makeTemplateObject";
            __createBinding(e)
        }
    return e[__metadata].objectID
},
getWeakData: function(e, t) {

    if (!__assign(e, __metadata)) {

        if (!__generator(e)) return !0;
        if (!t) return !1;
        __createBinding(e)
    }
return e[__metadata].weakData
},
onFreeze: function(e) {

    return __param  &&  __exportStar.REQUIRED  &&  __generator(e)  &&  !__assign(e, __metadata)  &&  __createBinding(e), e
}
};
r[__metadata] = !0
}, function(e, t, n) {

"use strict";
var r = n(18).__awaiter,
__extends = n(77),
__assign = n(110),
__rest = n(40),
u = n(83),
__decorate = n(66),
__param = n(75),
__metadata = n(111),
__awaiter = n(14),
__generator = n(123).fastKey,
__createBinding = n(42),
__exportStar = __createBinding.set,
__values = __createBinding.getterFor;
e.exports = {

    getConstructor: function(e, t, n, __param) {

        var __metadata = e((function(e, r) {

            u(e, __metadata, t), __exportStar(e, {

                type: t,
                index: __extends(null),
                first: void 0,
                last: void 0,
                size: 0
            }), __awaiter  ||  (e.size = 0), null  !=  r  &&  __decorate(r, e[__param], e, n)
    })),
__createBinding = __values(t),
__read = function(e, t, n) {

    var r, __extends, __assign = __createBinding(e),
    __rest = __spread(e, t);
    return __rest ? __rest.value = n : (__assign.last = __rest = {

        index: __extends = __generator(t, !0),
        key: t,
        value: n,
        previous: r = __assign.last,
        next: void 0,
        removed: !1
    }, __assign.first  ||  (__assign.first = __rest), r  &&  (r.next = __rest), __awaiter ? __assign.size++ : e.size++, "F"  ! ==   __extends  &&  (__assign.index[__extends] = __rest)), e
},
__spread = function(e, t) {

    var n, r = __createBinding(e),
    __extends = __generator(t);
    if ("F"  ! ==   __extends) return r.index[__extends];
    for (n = r.first; n; n = n.next)
    if (n.key  ==  t) return n
};
return __assign(__metadata.prototype, {

    clear: function() {

        for (var e = __createBinding(this), t = e.index, n = e.first; n;) n.removed = !0, n.previous  &&  (n.previous = n.previous.next = void 0), delete t[n.index], n = n.next;
        e.first = e.last = void 0, __awaiter ? e.size = 0 : this.size = 0
    },
delete: function(e) {

    var t = this,
    n = __createBinding(t),
    r = __spread(t, e);
    if (r) {

        var __extends = r.next,
        __assign = r.previous;
        delete n.index[r.index], r.removed = !0, __assign  &&  (__assign.next = __extends), __extends  &&  (__extends.previous = __assign), n.first  ==  r  &&  (n.first = __extends), n.last  ==  r  &&  (n.last = __assign), __awaiter ? n.size-- : t.size--
    }
return !!r
},
forEach: function(e) {

    for (var t, n = __createBinding(this), r = __rest(e, arguments.length > 1 ? arguments[1] : void 0, 3); t = t ? t.next : n.first;)
    for (r(t.value, t.key, this); t  &&  t.removed;) t = t.previous
},
has: function(e) {

    return !!__spread(this, e)
}
}), __assign(__metadata.prototype, n ? {

get: function(e) {

    var t = __spread(this, e);
    return t  &&  t.value
},
set: function(e, t) {

    return __read(this, 0   == =  e ? 0 : e, t)
}
} : {

add: function(e) {

    return __read(this, e = 0   == =  e ? 0 : e, e)
}
}), __awaiter  &&  r(__metadata.prototype, "size", {

get: function() {

    return __createBinding(this).size
}
}), __metadata
},
setStrong: function(e, t, n) {

    var r = t + " Iterator",
    __extends = __values(t),
    __assign = __values(r);
    __param(e, t, (function(e, t) {

        __exportStar(this, {

            type: r,
            target: e,
            state: __extends(e),
            kind: t,
            last: void 0
        })
}), (function() {

for (var e = __assign(this), t = e.kind, n = e.last; n  &&  n.removed;) n = n.previous;
return e.target  &&  (e.last = n = n ? n.next : e.state.first) ? "keys"  ==  t ? {

    value: n.key,
    done: !1
} : "values"  ==  t ? {

value: n.value,
done: !1
} : {

value: [n.key, n.value],
done: !1
} : (e.target = void 0, {

value: void 0,
done: !0
})
}), n ? "entries" : "values", !n, !0), __metadata(t)
}
}
}, function(e, t, n) {

n(12)("iterator")
}, function(e, t, n) {

var r = n(107),
__extends = n(80).concat("length", "prototype");
t.__awaiter = Object.getOwnPropertyNames  ||  function(e) {

    return r(e, __extends)
}
}, function(e, t) {

t.__awaiter = Object.getOwnPropertySymbols
}, function(e, t, n) {

e.exports = n(268)
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
}), t.default = {

zIndex: 1e4
}
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
}), t.default = {

focus: !0,
height: 300,
placeholder: "请输入正文",
zIndexFullScreen: 10002,
showFullScreen: !0
}
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(4));
(0, __extends.default)(t, "__esModule", {

    value: !0
}), t.getPasteImgs = t.getPasteHtml = t.getPasteText = void 0;
var __rest = n(2),
u = n(6),
__decorate = __rest.__importDefault(n(292));

function __param(e) {

    var t = e.clipboardData,
    n = "";
    return n = null  ==  t ? window.clipboardData  &&  window.clipboardData.getData("text") : t.getData("text/plain"), u.replaceHtmlSymbol(n)
}
t.getPasteText = __param, t.getPasteHtml = function(e, t, n) {

    void 0   == =  t  &&  (t = !0), void 0   == =  n  &&  (n = !1);
    var r = e.clipboardData,
    __extends = "";
    if (r  &&  (__extends = r.getData("text/html")), !__extends) {

        var __assign = __param(e);
        if (!__assign) return "";
        __extends = "<__createBinding>" + __assign + "</__createBinding>"
    }
return __extends = (__extends = __extends.replace(/<(\__generator)/gm, (function(e, t) {

    return "&lt;
    " + t
}))).replace(/<(\/?meta.*?)>/gim, ""), __extends = __decorate.default(__extends, t, n)
}, t.getPasteImgs = function(e) {

var t, n = [];
if (__param(e)) return n;
var r = null   == =  (t = e.clipboardData)  ||  void 0   == =  t ? void 0 : t.items;
return r ? ((0, __assign.default)(u).call(u, r, (function(e, t) {

    var r = t.type;
    /image/__extends.test(r)  &&  n.push(t.getAsFile())
})), n) : n
}
}, function(e, t, n) {

e.exports = n(294)
}, function(e, t, n) {

e.exports = n(310)
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(4)),
__rest = r(n(46));
(0, __extends.default)(t, "__esModule", {

    value: !0
});
var u = n(2).__importDefault(n(3)),
__decorate = n(7),
__param = function() {

    function e(e, t) {

        var n = this;
        this.hideTimeoutId = 0, this.menu = e, this.conf = t;
        var r = u.default('<div class="__asyncDelegator-e-droplist"></div>'),
        __extends = u.default("<__createBinding>" + t.title + "</__createBinding>");
        __extends.addClass("__asyncDelegator-e-dp-title"), r.append(__extends);
        var __param = t.list  ||  [],
        __metadata = t.type  ||  "list",
        __awaiter = t.clickHandler  ||  __decorate.EMPTY_FN,
        __generator = u.default('<ul class="' + ("list"   == =  __metadata ? "__asyncDelegator-e-list" : "__asyncDelegator-e-block") + '"></ul>');
        (0, __assign.default)(__param).call(__param, (function(e) {

            var t = e.$elem,
            r = e.value,
            __extends = u.default('<li class="__asyncDelegator-e-item"></li>');
            t  &&  (__extends.append(t), __generator.append(__extends), __extends.on("click", (function(e) {

                __awaiter(r), e.stopPropagation(), n.hideTimeoutId = (0, __rest.default)((function() {

                    n.hide()
                }))
        })))
})), r.append(__generator), r.on("mouseleave", (function() {

n.hideTimeoutId = (0, __rest.default)((function() {

    n.hide()
}))
})), this.$container = r, this.rendered = !1, this._show = !1
}
return e.prototype.show = function() {

    this.hideTimeoutId  &&  clearTimeout(this.hideTimeoutId);
    var e = this.menu.$elem,
    t = this.$container;
    if (!this._show) {

        if (this.rendered) t.show();
        else {

            var n = e.getBoundingClientRect().height  ||  0,
            r = this.conf.width  ||  100;
            t.css("margin-top", n + "px").css("width", r + "px"), e.append(t), this.rendered = !0
        }
    this._show = !0
}
}, e.prototype.hide = function() {

var e = this.$container;
this._show  &&  (e.hide(), this._show = !1)
}, (0, __extends.default)(e.prototype, "isShow", {

get: function() {

    return this._show
},
enumerable: !1,
configurable: !0
}), e
}();
t.default = __param
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(92)),
__assign = r(n(1)),
__rest = r(n(4));
(0, __assign.default)(t, "__esModule", {

    value: !0
});
var u = n(6);
t.default = function(e, t) {

    var n = new XMLHttpRequest;
    if (n.open("POST", e), n.timeout = t.timeout  ||  1e4, n.ontimeout = function() {

        console.error("wangEditor - 请求超时"), t.onTimeout  &&  t.onTimeout(n)
    }, n.upload  &&  (n.upload.onprogress = function(e) {

    var n = e.loaded / e.total;
    t.onProgress  &&  t.onProgress(n, e)
}), t.headers  &&  (0, __rest.default)(u).call(u, t.headers, (function(e, t) {

n.setRequestHeader(e, t)
})), n.withCredentials = !!t.withCredentials, t.beforeSend) {

var r = t.beforeSend(n);
if (r  &&  "object"   == =  (0, __extends.default)(r)  &&  r.prevent) return r.msg
}
return n.onreadystatechange = function() {

    if (4   == =  n.readyState) {

        var e = n.status;
        if (!(e < 200  ||  e  >=  300  &&  e < 400)) {

            if (e  >=  400) return console.error("wangEditor - XHR 报错，状态码 " + e), void(t.onError  &&  t.onError(n));
            var r, __assign = n.responseText;
            if ("object"  ! ==   (0, __extends.default)(__assign)) try {

                r = JSON.parse(__assign)
            } catch (e) {

            return console.error("wangEditor - 返回结果不是 JSON 格式", __assign), void(t.onFail  &&  t.onFail(n, __assign))
        } else r = __assign;
    t.onSuccess(n, r)
}
}
}, n.send(t.formData  ||  null), n
}
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(342)),
__rest = r(n(46));
(0, __extends.default)(t, "__esModule", {

    value: !0
});
var u = n(2).__importDefault(n(3)),
__decorate = function() {

    function e(e) {

        this.editor = e, this.$textContainer = e.$textContainerElem, this.$bar = u.default('<div class="__asyncDelegator-e-progress"></div>'), this.isShow = !1, this.time = 0, this.timeoutId = 0
    }
return e.prototype.show = function(e) {

    var t = this;
    if (!this.isShow) {

        this.isShow = !0;
        var n = this.$bar;
        this.$textContainer.append(n), (0, __assign.default)() - this.time > 100  &&  e  <=  1  &&  (n.css("width", 100 * e + "%"), this.time = (0, __assign.default)());
        var r = this.timeoutId;
        r  &&  clearTimeout(r), this.timeoutId = (0, __rest.default)((function() {

            t.hide()
        }), 500)
}
}, e.prototype.hide = function() {

this.$bar.remove(), this.isShow = !1, this.time = 0, this.timeoutId = 0
}, e
}();
t.default = __decorate
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
}), t.ListType = void 0;
var r, __extends = n(2),
__assign = __extends.__importDefault(n(3)),
__rest = __extends.__importDefault(n(24)),
u = n(47),
__decorate = __extends.__importStar(n(371));
! function(e) {

    e.OrderedList = "OL", e.UnorderedList = "UL"
}(r = t.ListType  ||  (t.ListType = {
}));
var __param = function(e) {

    function t(t) {

        var n = this,
        __extends = __assign.default('<div class="__asyncDelegator-e-menu" data-title="序列">\n <__extends class="__asyncDelegator-e-icon-list2"></__extends>\n </div>'),
        __rest = {

            width: 130,
            title: "序列",
            type: "list",
            list: [{

                    $elem: __assign.default('\n <__createBinding>\n <__extends class="__asyncDelegator-e-icon-list2 __asyncDelegator-e-drop-list-item"></__extends>\n ' + t.i18next.t("menus.dropListMenu.list.无序列表") + "\n <__createBinding>"),
                    value: r.UnorderedList
                }, {

                $elem: __assign.default('<__createBinding>\n <__extends class="__asyncDelegator-e-icon-list-numbered __asyncDelegator-e-drop-list-item"></__extends>\n ' + t.i18next.t("menus.dropListMenu.list.有序列表") + "\n <__createBinding>"),
                value: r.OrderedList
            }],
    clickHandler: function(e) {

        n.command(e)
    }
};
return n = e.call(this, __extends, t, __rest)  ||  this
}
return __extends.__extends(t, e), t.prototype.command = function(e) {

    void 0  ! ==   this.editor.selection.getSelectionContainerElem()  &&  (this.handleSelectionRangeNodes(e), this.tryChangeActive())
}, t.prototype.validator = function(e, t, n) {

return !(!e.length  ||  !t.length  ||  n.equal(e)  ||  n.equal(t))
}, t.prototype.handleSelectionRangeNodes = function(e) {

var t = this.editor,
n = t.selection,
r = e.toLowerCase(),
__extends = n.getSelectionContainerElem(),
__assign = n.getSelectionStartElem().getNodeTop(t),
__rest = n.getSelectionEndElem().getNodeTop(t);
if (this.validator(__assign, __rest, t.$textElem)) {

    var __param = n.getRange(),
    __metadata = null  ==  __param ? void 0 : __param.collapsed;
    t.$textElem.equal(__extends)  ||  (__extends = __extends.getNodeTop(t));
    var __awaiter, __generator = {

        editor: t,
        listType: e,
        listTarget: r,
        $selectionElem: __extends,
        $startElem: __assign,
        $endElem: __rest
    };
__awaiter = this.isOrderElem(__extends) ? __decorate.ClassType.Wrap : this.isOrderElem(__assign)  &&  this.isOrderElem(__rest) ? __decorate.ClassType.Join : this.isOrderElem(__assign) ? __decorate.ClassType.StartJoin : this.isOrderElem(__rest) ? __decorate.ClassType.EndJoin : __decorate.ClassType.Other;
var __createBinding = new __decorate.default(__decorate.createListHandle(__awaiter, __generator, __param));
u.updateRange(t, __createBinding.getSelectionRangeElem(), !!__metadata)
}
}, t.prototype.isOrderElem = function(e) {

var t = e.getNodeName();
return t   == =  r.OrderedList  ||  t   == =  r.UnorderedList
}, t.prototype.tryChangeActive = function() {
}, t
}(__rest.default);
t.default = __param
}, function(e, t, n) {

e.exports = n(395)
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
}), t.default = function(e) {

var t = e.selection.getSelectionContainerElem();
return !(!(null  ==  t ? void 0 : t.length)  ||  "CODE"  !=  t.getNodeName()  &&  "PRE"  !=  t.getNodeName()  &&  "CODE"  !=  t.parent().getNodeName()  &&  "PRE"  !=  t.parent().getNodeName()  &&  !/hljs/.test(t.parent().attr("class")))
}
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(29));
(0, __extends.default)(t, "__esModule", {

    value: !0
}), t.todo = void 0;
var __rest = n(2).__importDefault(n(3)),
u = function() {

    function e(e) {

        var t;
        this.template = '<ul class="__asyncDelegator-e-todo"><li><span contenteditable="false"><input type="checkbox"></span></li></ul>', this.checked = !1, this.$todo = __rest.default(this.template), this.$child = null   == =  (t = null  ==  e ? void 0 : e.childNodes())  ||  void 0   == =  t ? void 0 : t.clone(!0)
    }
return e.prototype.init = function() {

    var e = this.$child,
    t = this.getInputContainer();
    e  &&  e.insertAfter(t)
}, e.prototype.getInput = function() {

var e = this.$todo;
return (0, __assign.default)(e).call(e, "input")
}, e.prototype.getInputContainer = function() {

return this.getInput().parent()
}, e.prototype.getTodo = function() {

return this.$todo
}, e
}();
t.todo = u, t.default = function(e) {

    var t = new u(e);
    return t.init(), t
}
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
});
var r = n(2);
n(146), n(148), n(152), n(154), n(156), n(158), n(160);
var __extends = r.__importDefault(n(87));
r.__exportStar(n(442), t);
try {

    document
} catch (e) {

throw new Error("请在浏览器环境下运行")
}
t.default = __extends.default
}, function(e, t, n) {

var r = n(143);
e.exports = r
}, function(e, t, n) {

n(144);
var r = n(9).Object,
__extends = e.exports = function(e, t, n) {

    return r.defineProperty(e, t, n)
};
r.defineProperty.sham  &&  (__extends.sham = !0)
}, function(e, t, n) {

var r = n(5),
__extends = n(14);
r({

    target: "Object",
    stat: !0,
    forced: !__extends,
    sham: !__extends
}, {

defineProperty: n(18).__awaiter
})
}, function(e, t) {

var n;
n = function() {

    return this
}();
try {

    n = n  ||  new Function("return this")()
} catch (e) {

"object"   == =  ("undefined"  ==  typeof window ? "undefined" : u(window))  &&  (n = window)
}
e.exports = n
}, function(e, t, n) {

var r = n(20),
__extends = n(147);
"string"  ==  typeof(__extends = __extends.__esModule ? __extends.default : __extends)  &&  (__extends = [
    [e.__extends, __extends, ""]
]);
var __assign = {

    insert: "head",
    singleton: !1
};
r(__extends, __assign), e.exports = __extends.locals  ||  {
}
}, function(e, t, n) {

(t = n(21)(!1)).push([e.__extends, '.__asyncDelegator-e-toolbar, \n.__asyncDelegator-e-text-container, \n.__asyncDelegator-e-menu-panel {
        \n padding: 0;
        \n margin: 0;
        \n box-sizing: border-box;
        \n background-color: #fff;
        \n /*表情菜单样式*/\n /*分割线样式*/\n
    }\n.__asyncDelegator-e-toolbar h1, \n.__asyncDelegator-e-text-container h1, \n.__asyncDelegator-e-menu-panel h1 {
    \n font-size: 32px !important;
    \n
}\n.__asyncDelegator-e-toolbar h2, \n.__asyncDelegator-e-text-container h2, \n.__asyncDelegator-e-menu-panel h2 {
\n font-size: 24px !important;
\n
}\n.__asyncDelegator-e-toolbar h3, \n.__asyncDelegator-e-text-container h3, \n.__asyncDelegator-e-menu-panel h3 {
\n font-size: 18.72px !important;
\n
}\n.__asyncDelegator-e-toolbar h4, \n.__asyncDelegator-e-text-container h4, \n.__asyncDelegator-e-menu-panel h4 {
\n font-size: 16px !important;
\n
}\n.__asyncDelegator-e-toolbar h5, \n.__asyncDelegator-e-text-container h5, \n.__asyncDelegator-e-menu-panel h5 {
\n font-size: 13.28px !important;
\n
}\n.__asyncDelegator-e-toolbar __createBinding, \n.__asyncDelegator-e-text-container __createBinding, \n.__asyncDelegator-e-menu-panel __createBinding {
\n font-size: 16px !important;
\n
}\n.__asyncDelegator-e-toolbar .eleImg, \n.__asyncDelegator-e-text-container .eleImg, \n.__asyncDelegator-e-menu-panel .eleImg {
\n cursor: pointer;
\n display: inline-block;
\n font-size: 18px;
\n padding: 0 3px;
\n
}\n.__asyncDelegator-e-toolbar *, \n.__asyncDelegator-e-text-container *, \n.__asyncDelegator-e-menu-panel * {
\n padding: 0;
\n margin: 0;
\n box-sizing: border-box;
\n
}\n.__asyncDelegator-e-toolbar hr, \n.__asyncDelegator-e-text-container hr, \n.__asyncDelegator-e-menu-panel hr {
\n cursor: pointer;
\n display: block;
\n height: 0px;
\n border: 0;
\n border-top: 3px solid #ccc;
\n margin: 20px 0;
\n
}\n.__asyncDelegator-e-clear-fix:after {
\n content: "";
\n display: table;
\n clear: both;
\n
}\n.__asyncDelegator-e-drop-list-item {
\n position: relative;
\n top: 1px;
\n padding-right: 7px;
\n color: #333 !important;
\n
}\n.__asyncDelegator-e-drop-list-tl {
\n padding-left: 10px;
\n text-align: left;
\n
}\n', ""]), e.exports = t
}, function(e, t, n) {

var r = n(20),
__extends = n(149);
"string"  ==  typeof(__extends = __extends.__esModule ? __extends.default : __extends)  &&  (__extends = [
    [e.__extends, __extends, ""]
]);
var __assign = {

    insert: "head",
    singleton: !1
};
r(__extends, __assign), e.exports = __extends.locals  ||  {
}
}, function(e, t, n) {

var r = n(21),
__extends = n(150),
__assign = n(151);
t = r(!1);
var __rest = __extends(__assign);
t.push([e.__extends, "@font-face {
        \n font-family: '__asyncDelegator-e-icon';
        \n src: url(" + __rest + ') format(\'truetype\');
        \n font-weight: normal;
        \n font-style: normal;
        \n
    }\n[class^="__asyncDelegator-e-icon-"], \n[class *= " __asyncDelegator-e-icon-"] {
    \n /* use !important to prevent issues with browser extensions that change fonts */\n font-family: \'__asyncDelegator-e-icon\' !important;
    \n speak: none;
    \n font-style: normal;
    \n font-weight: normal;
    \n font-variant: normal;
    \n text-transform: none;\n line-height: 1;\n /* Better Font Rendering   == =   == =   == =  ==  */\n -webkit-font-smoothing: antialiased;\n -moz-osx-font-smoothing: grayscale;\n
}\n.__asyncDelegator-e-icon-close:before {
\n content: "\\f00d";\n
}\n.__asyncDelegator-e-icon-upload2:before {
\n content: "\\e9c6";\n
}\n.__asyncDelegator-e-icon-trash-__assign:before {
\n content: "\\f014";\n
}\n.__asyncDelegator-e-icon-header:before {
\n content: "\\f1dc";\n
}\n.__asyncDelegator-e-icon-pencil2:before {
\n content: "\\e906";\n
}\n.__asyncDelegator-e-icon-paint-brush:before {
\n content: "\\f1fc";\n
}\n.__asyncDelegator-e-icon-image:before {
\n content: "\\e90d";\n
}\n.__asyncDelegator-e-icon-play:before {
\n content: "\\e912";\n
}\n.__asyncDelegator-e-icon-location:before {
\n content: "\\e947";\n
}\n.__asyncDelegator-e-icon-undo:before {
\n content: "\\e965";\n
}\n.__asyncDelegator-e-icon-redo:before {
\n content: "\\e966";\n
}\n.__asyncDelegator-e-icon-quotes-left:before {
\n content: "\\e977";\n
}\n.__asyncDelegator-e-icon-list-numbered:before {
\n content: "\\e9b9";\n
}\n.__asyncDelegator-e-icon-list2:before {
\n content: "\\e9bb";\n
}\n.__asyncDelegator-e-icon-link:before {
\n content: "\\e9cb";\n
}\n.__asyncDelegator-e-icon-happy:before {
\n content: "\\e9df";\n
}\n.__asyncDelegator-e-icon-bold:before {
\n content: "\\ea62";\n
}\n.__asyncDelegator-e-icon-underline:before {
\n content: "\\ea63";\n
}\n.__asyncDelegator-e-icon-italic:before {
\n content: "\\ea64";\n
}\n.__asyncDelegator-e-icon-strikethrough:before {
\n content: "\\ea65";\n
}\n.__asyncDelegator-e-icon-table2:before {
\n content: "\\ea71";\n
}\n.__asyncDelegator-e-icon-paragraph-left:before {
\n content: "\\ea77";\n
}\n.__asyncDelegator-e-icon-paragraph-center:before {
\n content: "\\ea78";\n
}\n.__asyncDelegator-e-icon-paragraph-right:before {
\n content: "\\ea79";\n
}\n.__asyncDelegator-e-icon-paragraph-justify:before {
\n content: "\\ea7a";\n
}\n.__asyncDelegator-e-icon-terminal:before {
\n content: "\\f120";\n
}\n.__asyncDelegator-e-icon-page-break:before {
\n content: "\\ea68";\n
}\n.__asyncDelegator-e-icon-cancel-circle:before {
\n content: "\\ea0d";\n
}\n.__asyncDelegator-e-icon-font:before {
\n content: "\\ea5c";\n
}\n.__asyncDelegator-e-icon-text-heigh:before {
\n content: "\\ea5f";\n
}\n.__asyncDelegator-e-icon-paint-format:before {
\n content: "\\e90c";\n
}\n.__asyncDelegator-e-icon-indent-increase:before {
\n content: "\\ea7b";\n
}\n.__asyncDelegator-e-icon-indent-decrease:before {
\n content: "\\ea7c";\n
}\n.__asyncDelegator-e-icon-row-height:before {
\n content: "\\e9be";\n
}\n.__asyncDelegator-e-icon-fullscreen_exit:before {
\n content: "\\e900";\n
}\n.__asyncDelegator-e-icon-fullscreen:before {
\n content: "\\e901";\n
}\n.__asyncDelegator-e-icon-split-line:before {
\n content: "\\ea0b";\n
}\n.__asyncDelegator-e-icon-checkbox-checked:before {
\n content: "\\ea52";\n
}\n', ""]), e.exports = t
}, function(e, t, n) {

"use strict";
e.exports = function(e, t) {

    return t  ||  (t = {
    }), "string"  !=  typeof(e = e  &&  e.__esModule ? e.default : e) ? e : (/^['"].*['"]$/.test(e)  &&  (e = e.slice(1, -1)), t.hash  &&  (e  +=  t.hash), /["'() \t\n]/.test(e)  ||  t.needQuotes ? '"'.concat(e.replace(/"/__spread, '\\"').replace(/\n/__spread, "\\n"), '"') : e)
}
}, function(e, t, n) {

"use strict";
n.r(t), t.default = "data:font/woff;
base64, d09GRgABAAAAABskAAsAAAAAGtgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABPUy8yAAABCAAAAGAAAABgDxIPFWNtYXAAAAFoAAABHAAAARz2mfAgZ2FzcAAAAoQAAAAIAAAACAAAABBnbHlmAAACjAAAFXwAABV8IH7+mGhlYWQAABgIAAAANgAAADYb6gumaGhlYQAAGEAAAAAkAAAAJAkjBWlobXR4AAAYZAAAAKQAAACkmYcEbmxvY2EAABkIAAAAVAAAAFReAmKYbWF4cAAAGVwAAAAgAAAAIAA0ALZuYW1lAAAZfAAAAYYAAAGGmUoJ+3Bvc3QAABsEAAAAIAAAACAAAwAAAAMD7wGQAAUAAAKZAswAAACPApkCzAAAAesAMwEJAAAAAAAAAAAAAAAAAAAAARAAAAAAAAAAAAAAAAAAAAAAQAAA8fwDwP/AAEADwABAAAAAAQAAAAAAAAAAAAAAIAAAAAAAAwAAAAMAAAAcAAEAAwAAABwAAwABAAAAHAAEAQAAAAA8ACAABAAcAAEAIOkB6QbpDekS6UfpZul36bnpu+__read+6cbpy+nf6gvqDepS6lzqX+pl6nHqfPAN8BTxIPHc8fz//__awaiter//AAAAAAAg6QDpBukM6RLpR+ll6Xfpuem76b7pxunL6d/qC+oN6lLqXOpf6mLqcep38A3wFPEg8dzx/__classPrivateFieldGet/9//8AAf/jFwQXABb7FvcWwxamFpYWVRZUFlIWSxZHFjQWCRYIFcQVuxW5FbcVrBWnEBcQEQ8GDksOLAADAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAB//8ADwABAAAAAAAAAAAAAgAANzkBAAAAAAEAAAAAAAAAAAACAAA3OQEAAAAAAQAAAAAAAAAAAAIAADc5AQAAAAAEAEEAAQO/A38ABQALABEAFwAAATMVIREzAxEhFSMVATUzESE1ETUhESM1Av/__await/sJ+fgE+wP4Cfv7CAT5+Ar9+AT78ggE+fsACvsD+wn7+An7+wsAAAAAABABBAAEDvwN/AAUACwARABcAAAEhESM1IxM1MxEhNQERIRUjFREVMxUhEQKBAT5+wMB+/sL9wAE+wMD+wgN//sLA/X7A/sJ+AcIBPn7A/v7AfgE+AAAAAAIAAP/ABAADwAAEABMAAAE3AScBAy4BJxM3ASMBAyUBNQEHAYCAAcBA/kCfFzsyY4ABgMD+gMACgAGA/oBOAUBAAcBA/kD+nTI7FwERTgGA/oD9gMABgMD+gIAAAgAA/8AEAAOAACkALQAAAREjNTQmIyEiBh0BFBYzITI2PQEzESEVIyIGFREUFjsBMjY1ETQmKwE1ASE1IQQAwCYa/UAaJiYaAsAaJoD9wCANExMNgA0TEw0gAUD9QALAAYABgEAaJiYawBomJhpA/wCAEw3+wA0TEw0BQA0TQAGAQAAABAAAAAAEAAOAABAAIQAtADQAAAE4ATEROAExITgBMRE4ATEhNSEiBhURFBYzITI2NRE0JiMHFAYjIiY1NDYzMhYTITUTATM3A8D8gAOA/IAaJiYaA4AaJiYagDgoKDg4KCg4QP0A4AEAQOADQP0AAwBAJhr9ABomJhoDABom4Cg4OCgoODj9uIABgP7AwAAAAgAAAEAEAANAADgAPAAAASYnLgEnJiMiBw4BBwYHBgcOAQcGFRQXHgEXFhcWFx4BFxYzMjc+ATc2NzY3PgE3NjU0Jy4BJyYnARENAQPVNjg5djw9Pz89PHY5ODYLBwgLAwMDAwsIBws2ODl2PD0/Pz08djk4NgsHCAsDAwMDCwgHC/2rAUD+wAMgCAYGCAICAgIIBgYIKSoqWS0uLy8uLVkqKikIBgYIAgICAggGBggpKipZLS4vLy4tWSoqKf3gAYDAwAAAAAACAMD/wANAA8AAGwAnAAABIgcOAQcGFRQXHgEXFjEwNz4BNzY1NCcuAScmAyImNTQ2MzIWFRQGAgBCOzpXGRkyMngyMjIyeDIyGRlXOjtCUHBwUFBwcAPAGRlXOjtCeH19zEFBQUHMfX14Qjs6VxkZ/gBwUFBwcFBQcAAAAQAAAAAEAAOAACsAAAEiBw4BBwYHJxEhJz4BMzIXHgEXFhUUBw4BBwYHFzY3PgE3NjU0Jy4BJyYjAgA1MjJcKSkjlgGAkDWLUFBFRmkeHgkJIhgYHlUoICAtDAwoKIteXWoDgAoLJxscI5b+gJA0PB4eaUZFUCsoKUkgIRpgIysrYjY2OWpdXosoKAABAAAAAAQAA4AAKgAAExQXHgEXFhc3JicuAScmNTQ3PgE3NjMyFhcHIREHJicuAScmIyIHDgEHBgAMDC0gIChVHhgYIgkJHh5pRkVQUIs1kAGAliMpKVwyMjVqXV6LKCgBgDk2NmIrKyNgGiEgSSkoK1BFRmkeHjw0kAGAliMcGycLCigoi15dAAAAAAIAAABABAEDAAAmAE0AABMyFx4BFxYVFAcOAQcGIyInLgEnJjUnNDc+ATc2MxUiBgcOAQc+ASEyFx4BFxYVFAcOAQcGIyInLgEnJjUnNDc+ATc2MxUiBgcOAQc+AeEuKSk9ERISET0pKS4uKSk9ERIBIyN6UlFdQHUtCRAHCBICSS4pKT0REhIRPSkpLi4pKT0REgEjI3pSUV1AdS0JEAcIEgIAEhE9KSkuLikpPRESEhE9KSkuIF1RUnojI4AwLggTCgIBEhE9KSkuLikpPRESEhE9KSkuIF1RUnojI4AwLggTCgIBAAAGAED/wAQAA8AAAwAHAAsAEQAdACkAACUhFSERIRUhESEVIScRIzUjNRMVMxUjNTc1IzUzFRURIzUzNSM1MzUjNQGAAoD9gAKA/YACgP2AwEBAQIDAgIDAwICAgICAgAIAgAIAgMD/AMBA/fIyQJI8MkCS7v7AQEBAQEAABgAA/8AEAAPAAAMABwALABcAIwAvAAABIRUhESEVIREhFSEBNDYzMhYVFAYjIiYRNDYzMhYVFAYjIiYRNDYzMhYVFAYjIiYBgAKA/YACgP2AAoD9gP6ASzU1S0s1NUtLNTVLSzU1S0s1NUtLNTVLA4CA/wCA/wCAA0A1S0s1NUtL/rU1S0s1NUtL/rU1S0s1NUtLAAUAAABABWADAAADAAcACwAOABEAABMhFSEVIRUhFSEVIQEXNzUnBwADgPyAA4D8gAOA/IAD4MDAwMADAMBAwEDAAUDAwEDAwAAAAAADAAAAAAQAA6AAAwANABQAADchFSElFSE1EyEVITUhJQkBIxEjEQAEAPwABAD8AIABAAEAAQD9YAEgASDggEBAwEBAAQCAgMABIP7g/wABAAAAAAACAB7/zAPiA7QAMwBkAAABIiYnJicmNDc2PwE+ATMyFhcWFxYUBwYPAQYiJyY0PwE2NCcuASMiBg8BBhQXFhQHDgEjAyImJyYnJjQ3Nj8BNjIXFhQPAQYUFx4BMzI2PwE2NCcmNDc2MhcWFxYUBwYPAQ4BIwG4ChMIIxISEhIjwCNZMTFZIyMSEhISI1gPLA8PD1gpKRQzHBwzFMApKQ8PCBMKuDFZIyMSEhISI1gPLA8PD1gpKRQzHBwzFMApKQ8PDysQIxISEhIjwCNZMQFECAckLS1eLS0kwCIlJSIkLS1eLS0kVxAQDysPWCl0KRQVFRTAKXQpDysQBwj+iCUiJC0tXi0tJFcQEA8rD1gpdCkUFRUUwCl0KQ8rEA8PJC0tXi0tJMAiJQAAAAAFAAD/wAQAA8AAGwA3AFMAXwBrAAAFMjc+ATc2NTQnLgEnJiMiBw4BBwYVFBceARcWEzIXHgEXFhUUBw4BBwYjIicuAScmNTQ3PgE3NhMyNz4BNzY3BgcOAQcGIyInLgEnJicWFx4BFxYnNDYzMhYVFAYjIiYlNDYzMhYVFAYjIiYCAGpdXosoKCgoi15dampdXosoKCgoi15dalZMTHEgISEgcUxMVlZMTHEgISEgcUxMVisrKlEmJiMFHBtWODc/Pzc4VhscBSMmJlEqK9UlGxslJRsbJQGAJRsbJSUbGyVAKCiLXl1qal1eiygoKCiLXl1qal1eiygoA6AhIHFMTFZWTExxICEhIHFMTFZWTExxICH+CQYGFRAQFEM6OlYYGRkYVjo6QxQQEBUGBvcoODgoKDg4KCg4OCgoODgAAAEAAAFABAACQAAPAAATFRQWMyEyNj0BNCYjISIGABMNA8ANExMN/EANEwIgwA0TEw3ADRMTAAAAAwAA/8AEAAPAABsANwBDAAABIgcOAQcGFRQXHgEXFjMyNz4BNzY1NCcuAScmAyInLgEnJjU0Nz4BNzYzMhceARcWFRQHDgEHBhMHJwcXBxc3FzcnNwIAal1eiygoKCiLXl1qal1eiygoKCiLXl1qVkxMcSAhISBxTExWVkxMcSAhISBxTExKoKBgoKBgoKBgoKADwCgoi15dampdXosoKCgoi15dampdXosoKPxgISBxTExWVkxMcSAhISBxTExWVkxMcSAhAqCgoGCgoGCgoGCgoAACAAD/wAQAA8AADwAVAAABISIGFREUFjMhMjY1ETQmASc3FwEXA4D9ADVLSzUDADVLS/4L7VqTATNaA8BLNf0ANUtLNQMANUv85e5akgEyWgAAAAABAGX/wAObA8AAKQAAASImIyIHDgEHBhUUFjMuATU0NjcwBwYCBwYHFSETMzcjNx4BMzI2Nw4BAyBEaEZxU1RtGhtJSAYNZUoQEEs8PFkBPWzGLNc0LVUmLlAYHT0DsBAeHWE+P0FNOwsmN5lvA31+/sWPkCMZAgCA9gkPN2sJBwAAAAACAAAAAAQAA4AACQAXAAAlMwcnMxEjNxcjJREnIxEzFSE1MxEjBxEDgICgoICAoKCA/wBAwID+gIDAQMDAwAIAwMDA/wCA/UBAQALAgAEAAAMAwAAAA0ADgAAWAB8AKAAAAT4BNTQnLgEnJiMhESEyNz4BNzY1NCYBMzIWFRQGKwETIxEzMhYVFAYCxBwgFBRGLi81/sABgDUvLkYUFET+hGUqPDwpZp+fnyw+PgHbIlQvNS8uRhQU/IAUFEYuLzVGdAFGSzU1S/6AAQBLNTVLAAAAAAIAwAAAA0ADgAAfACMAAAEzERQHDgEHBiMiJy4BJyY1ETMRFBYXHgEzMjY3PgE1ASEVIQLAgBkZVzo7QkI7OlcZGYAbGBxJKChJHBgb/gACgP2AA4D+YDw0NU4WFxcWTjU0PAGg/mAeOBcYGxsYFzge/qCAAAAAAAEAgAAAA4ADgAALAAABFSMBMxUhNTMBIzUDgID+wID+QIABQIADgED9AEBAAwBAAAEAAAAABAADgAA9AAABFSMeARUUBgcOASMiJicuATUzFBYzMjY1NCYjITUhLgEnLgE1NDY3PgEzMhYXHgEVIzQmIyIGFRQWMzIWFwQA6xUWNTAscT4+cSwwNYByTk5yck7+AAEsAgQBMDU1MCxxPj5xLDA1gHJOTnJyTjtuKwHAQB1BIjViJCEkJCEkYjU0TEw0NExAAQMBJGI1NWIkISQkISRiNTRMTDQ0TCEfAAAACgAAAAAEAAOAAAMABwALAA8AEwAXABsAHwAjACcAABMRIREBNSEVHQEhNQEVITUjFSE1ESEVISUhFSERNSEVASEVISE1IRUABAD9gAEA/wABAP8AQP8AAQD/AAKAAQD/AAEA/IABAP8AAoABAAOA/IADgP3AwMBAwMACAMDAwMD/AMDAwAEAwMD+wMDAwAAABQAAAAAEAAOAAAMABwALAA8AEwAAEyEVIRUhFSERIRUhESEVIREhFSEABAD8AAKA/YACgP2ABAD8AAQA/AADgIBAgP8AgAFAgP8AgAAAAAAFAAAAAAQAA4AAAwAHAAsADwATAAATIRUhFyEVIREhFSEDIRUhESEVIQAEAPwAwAKA/YACgP2AwAQA/AAEAPwAA4CAQID/AIABQID/AIAAAAUAAAAABAADgAADAAcACwAPABMAABMhFSEFIRUhESEVIQEhFSERIRUhAAQA/AABgAKA/YACgP2A/oAEAPwABAD8AAOAgECA/wCAAUCA/wCAAAAAAAUAAAAABAADgAADAAcACwAPABMAABMhFSEVIRUhFSEVIRUhFSEVIRUhAAQA/AAEAPwABAD8AAQA/AAEAPwAA4CAQIBAgECAQIAAAAAGAAAAAAQAA4AAAwAHAAsADwATABYAABMhFSEFIRUhFSEVIRUhFSEFIRUhGQEFAAQA/AABgAKA/YACgP2AAoD9gP6ABAD8AAEAA4CAQIBAgECAQIABAAGAwAAAAAYAAAAABAADgAADAAcACwAPABMAFgAAEyEVIQUhFSEVIRUhFSEVIQUhFSEBESUABAD8AAGAAoD9gAKA/YACgP2A/oAEAPwAAQD/AAOAgECAQIBAgECAAoD+gMAAAQA/AD8C5gLmACwAACUUDwEGIyIvAQcGIyIvASY1ND8BJyY1ND8BNjMyHwE3NjMyHwEWFRQPARcWFQLmEE4QFxcQqKgQFxYQThAQqKgQEE4QFhcQqKgQFxcQThAQqKgQwxYQThAQqKgQEE4QFhcQqKgQFxcQThAQqKgQEE4QFxcQqKgQFwAAAAYAAAAAAyUDbgAUACgAPABNAFUAggAAAREUBwYrASInJjURNDc2OwEyFxYVMxEUBwYrASInJjURNDc2OwEyFxYXERQHBisBIicmNRE0NzY7ATIXFhMRIREUFxYXFjMhMjc2NzY1ASEnJicjBgcFFRQHBisBERQHBiMhIicmNREjIicmPQE0NzY7ATc2NzY7ATIXFh8BMzIXFhUBJQYFCCQIBQYGBQgkCAUGkgUFCCUIBQUFBQglCAUFkgUFCCUIBQUFBQglCAUFSf4ABAQFBAIB2wIEBAQE/oABABsEBrUGBAH3BgUINxobJv4lJhsbNwgFBQUFCLEoCBcWF7cXFhYJKLAIBQYCEv63CAUFBQUIAUkIBQYGBQj+twgFBQUFCAFJCAUGBgUI/rcIBQUFBQgBSQgFBgYF/lsCHf3jDQsKBQUFBQoLDQJmQwUCAgVVJAgGBf3jMCIjISIvAiAFBggkCAUFYBUPDw8PFWAFBQgAAgAHAEkDtwKvABoALgAACQEGIyIvASY1ND8BJyY1ND8BNjMyFwEWFRQHARUUBwYjISInJj0BNDc2MyEyFxYBTv72BgcIBR0GBuHhBgYdBQgHBgEKBgYCaQUFCP3bCAUFBQUIAiUIBQUBhf72BgYcBggHBuDhBgcHBh0FBf71BQgHBv77JQgFBQUFCCUIBQUFBQAAAAEAIwAAA90DbgCzAAAlIicmIyIHBiMiJyY1NDc2NzY3Njc2PQE0JyYjISIHBh0BFBcWFxYzFhcWFRQHBiMiJyYjIgcGIyInJjU0NzY3Njc2NzY9ARE0NTQ1NCc0JyYnJicmJyYnJiMiJyY1NDc2MzIXFjMyNzYzMhcWFRQHBiMGBwYHBh0BFBcWMyEyNzY9ATQnJicmJyY1NDc2MzIXFjMyNzYzMhcWFRQHBgciBwYHBhURFBcWFxYXMhcWFRQHBiMDwRkzMhoZMjMZDQgHCQoNDBEQChIBBxX+fhYHARUJEhMODgwLBwcOGzU1GhgxMRgNBwcJCQsMEA8JEgECAQIDBAQFCBIRDQ0KCwcHDho1NRoYMDEYDgcHCQoMDRAQCBQBBw8BkA4HARQKFxcPDgcHDhkzMhkZMTEZDgcHCgoNDRARCBQUCRERDg0KCwcHDgACAgICDAsPEQkJAQEDAwUMROAMBQMDBQzUUQ0GAQIBCAgSDwwNAgICAgwMDhEICQECAwMFDUUhAdACDQ0ICA4OCgoLCwcHAwYBAQgIEg8MDQICAgINDA8RCAgBAgEGDFC2DAcBAQcMtlAMBgEBBgcWDwwNAgICAg0MDxEICAEBAgYNT/3mRAwGAgIBCQgRDwwNAAACAAD/twP/A7cAEwA5AAABMhcWFRQHAgcGIyInJjU0NwE2MwEWFxYfARYHBiMiJyYnJicmNRYXFhcWFxYzMjc2NzY3Njc2NzY3A5soHh4avkw3RUg0NDUBbSEp/fgXJicvAQJMTHtHNjYhIRARBBMUEBASEQkXCA8SExUVHR0eHikDtxsaKCQz/plGNDU0SUkwAUsf/bErHx8NKHpNTBobLi86OkQDDw4LCwoKFiUbGhERCgsEBAIAAQAAAAAAAIWwaoFfDzz1AAsEAAAAAADbteOZAAAAANu145kAAP+3BWADwAAAAAgAAgAAAAAAAAABAAADwP/AAAAFgAAA//8FYAABAAAAAAAAAAAAAAAAAAAAKQQAAAAAAAAAAAAAAAIAAAAEAABBBAAAQQQAAAAEAAAABAAAAAQAAAAEAADABAAAAAQAAAAEAAAABAAAQAQAAAAFgAAABAAAAAQAAB4EAAAABAAAAAQAAAAEAAAABAAAZQQAAAAEAADABAAAwAQAAIAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAMlAD8DJQAAA74ABwQAACMD/wAAAAAAAAAKABQAHgBKAHYApADmAS4BkgHQAhYCXALQAw4DWAN+A6gEPgTeBPoFZAWOBdAF+AY6BnYGjgbmBy4HVgd+B6gHzgf8CCoIbgkmCXAKYgq+AAEAAAApALQACgAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAOAK4AAQAAAAAAAQAHAAAAAQAAAAAAAgAHAGAAAQAAAAAAAwAHADYAAQAAAAAABAAHAHUAAQAAAAAABQALABUAAQAAAAAABgAHAEsAAQAAAAAACgAaAIoAAwABBAkAAQAOAAcAAwABBAkAAgAOAGcAAwABBAkAAwAOAD0AAwABBAkABAAOAHwAAwABBAkABQAWACAAAwABBAkABgAOAFIAAwABBAkACgA0AKRpY29tb29uAGkAYwBvAG0AbwBvAG5WZXJzaW9uIDEuMABWAGUAcgBzAGkAbwBuACAAMQAuADBpY29tb29uAGkAYwBvAG0AbwBvAG5pY29tb29uAGkAYwBvAG0AbwBvAG5SZWd1bGFyAFIAZQBnAHUAbABhAHJpY29tb29uAGkAYwBvAG0AbwBvAG5Gb250IGdlbmVyYXRlZCBieSBJY29Nb29uLgBGAG8AbgB0ACAAZwBlAG4AZQByAGEAdABlAGQAIABiAHkAIABJAGMAbwBNAG8AbwBuAC4AAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"
}, function(e, t, n) {

var r = n(20),
__extends = n(153);
"string"  ==  typeof(__extends = __extends.__esModule ? __extends.default : __extends)  &&  (__extends = [
    [e.__extends, __extends, ""]
]);
var __assign = {

    insert: "head",
    singleton: !1
};
r(__extends, __assign), e.exports = __extends.locals  ||  {
}
}, function(e, t, n) {

(t = n(21)(!1)).push([e.__extends, '.__asyncDelegator-e-toolbar {
        \n display: flex;
        \n padding: 0 6px;
        \n flex-wrap: wrap;
        \n position: relative;
        \n /* 单个菜单 */\n
    }\n.__asyncDelegator-e-toolbar .__asyncDelegator-e-menu {
    \n position: relative;
    \n display: flex;
    \n width: 40px;
    \n height: 40px;
    \n align-items: center;
    \n justify-content: center;
    \n text-align: center;
    \n cursor: pointer;
    \n
}\n.__asyncDelegator-e-toolbar .__asyncDelegator-e-menu __extends {
\n color: #999;
\n
}\n.__asyncDelegator-e-toolbar .__asyncDelegator-e-menu:hover {
\n background-color: #F6F6F6;
\n
}\n.__asyncDelegator-e-toolbar .__asyncDelegator-e-menu:hover __extends {
\n color: #333;
\n
}\n.__asyncDelegator-e-toolbar .__asyncDelegator-e-active __extends {
\n color: #1e88e5;
\n
}\n.__asyncDelegator-e-toolbar .__asyncDelegator-e-active:hover __extends {
\n color: #1e88e5;
\n
}\n.__asyncDelegator-e-menu-tooltip {
\n position: absolute;
\n display: flex;
\n color: #f1f1f1;
\n background-color: rgba(0, 0, 0, 0.75);
\n box-shadow: 0 2px 8px 0 rgba(0, 0, 0, 0.15);
\n border-radius: 4px;
\n padding: 4px 5px 6px;
\n justify-content: center;
\n align-items: center;
\n
}\n.__asyncDelegator-e-menu-tooltip-up::after {
\n content: "";
\n position: absolute;
\n top: 100%;
\n left: 50%;
\n margin-left: -5px;
\n border: 5px solid rgba(0, 0, 0, 0);
\n border-top-color: rgba(0, 0, 0, 0.73);
\n
}\n.__asyncDelegator-e-menu-tooltip-down::after {
\n content: "";
\n position: absolute;
\n bottom: 100%;
\n left: 50%;
\n margin-left: -5px;
\n border: 5px solid rgba(0, 0, 0, 0);
\n border-bottom-color: rgba(0, 0, 0, 0.73);
\n
}\n.__asyncDelegator-e-menu-tooltip-item-wrapper {
\n font-size: 14px;
\n margin: 0 5px;
\n
}\n', ""]), e.exports = t
}, function(e, t, n) {

var r = n(20),
__extends = n(155);
"string"  ==  typeof(__extends = __extends.__esModule ? __extends.default : __extends)  &&  (__extends = [
    [e.__extends, __extends, ""]
]);
var __assign = {

    insert: "head",
    singleton: !1
};
r(__extends, __assign), e.exports = __extends.locals  ||  {
}
}, function(e, t, n) {

(t = n(21)(!1)).push([e.__extends, '.__asyncDelegator-e-text-container {
        \n position: relative;
        \n height: 100%;
        \n
    }\n.__asyncDelegator-e-text-container .__asyncDelegator-e-progress {
    \n position: absolute;
    \n background-color: #1e88e5;
    \n top: 0;
    \n left: 0;
    \n height: 1px;
    \n
}\n.__asyncDelegator-e-text-container .placeholder {
\n color: #D4D4D4;
\n position: absolute;
\n font-size: 11pt;
\n line-height: 22px;
\n left: 10px;
\n top: 10px;
\n -webkit-user-select: none;
\n -moz-user-select: none;
\n -ms-user-select: none;
\n user-select: none;
\n z-index: -1;
\n
}\n.__asyncDelegator-e-text {
\n padding: 0 10px;
\n overflow-__spreadArray: auto;
\n
}\n.__asyncDelegator-e-text __createBinding, \n.__asyncDelegator-e-text h1, \n.__asyncDelegator-e-text h2, \n.__asyncDelegator-e-text h3, \n.__asyncDelegator-e-text h4, \n.__asyncDelegator-e-text h5, \n.__asyncDelegator-e-text table, \n.__asyncDelegator-e-text pre {
\n margin: 10px 0;
\n line-height: 1.5;
\n
}\n.__asyncDelegator-e-text ul, \n.__asyncDelegator-e-text ol {
\n margin: 10px 0 10px 20px;
\n
}\n.__asyncDelegator-e-text blockquote {
\n display: block;
\n border-left: 8px solid #d0e5f2;
\n padding: 5px 10px;
\n margin: 10px 0;
\n line-height: 1.4;
\n font-size: 100%;
\n background-color: #f1f1f1;
\n
}\n.__asyncDelegator-e-text code {
\n display: inline-block;
\n background-color: #f1f1f1;
\n border-radius: 3px;
\n padding: 3px 5px;
\n margin: 0 3px;
\n
}\n.__asyncDelegator-e-text pre code {
\n display: block;
\n
}\n.__asyncDelegator-e-text table {
\n border-top: 1px solid #ccc;
\n border-left: 1px solid #ccc;
\n
}\n.__asyncDelegator-e-text table td, \n.__asyncDelegator-e-text table th {
\n border-bottom: 1px solid #ccc;
\n border-right: 1px solid #ccc;
\n padding: 3px 5px;
\n min-height: 30px;
\n height: 30px;
\n
}\n.__asyncDelegator-e-text table th {
\n border-bottom: 2px solid #ccc;
\n text-align: center;
\n background-color: #f1f1f1;
\n
}\n.__asyncDelegator-e-text:focus {
\n outline: none;
\n
}\n.__asyncDelegator-e-text img {
\n cursor: pointer;
\n
}\n.__asyncDelegator-e-text img:hover {
\n box-shadow: 0 0 5px #333;
\n
}\n.__asyncDelegator-e-text .__asyncDelegator-e-todo {
\n margin: 0 0 0 20px;
\n
}\n.__asyncDelegator-e-text .__asyncDelegator-e-todo li {
\n list-style: none;
\n font-size: 1em;
\n
}\n.__asyncDelegator-e-text .__asyncDelegator-e-todo li span:nth-child(1) {
\n position: relative;
\n left: -18px;
\n
}\n.__asyncDelegator-e-text .__asyncDelegator-e-todo li span:nth-child(1) input {
\n position: absolute;
\n margin-right: 3px;
\n
}\n.__asyncDelegator-e-text .__asyncDelegator-e-todo li span:nth-child(1) input[type=checkbox] {
\n top: 50%;
\n margin-top: -6px;
\n
}\n.__asyncDelegator-e-tooltip {
\n position: absolute;
\n display: flex;
\n color: #f1f1f1;
\n background-color: rgba(0, 0, 0, 0.75);
\n box-shadow: 0 2px 8px 0 rgba(0, 0, 0, 0.15);
\n border-radius: 4px;
\n padding: 4px 5px 6px;
\n justify-content: center;
\n align-items: center;
\n
}\n.__asyncDelegator-e-tooltip-up::after {
\n content: "";
\n position: absolute;
\n top: 100%;
\n left: 50%;
\n margin-left: -5px;
\n border: 5px solid rgba(0, 0, 0, 0);
\n border-top-color: rgba(0, 0, 0, 0.73);
\n
}\n.__asyncDelegator-e-tooltip-down::after {
\n content: "";
\n position: absolute;
\n bottom: 100%;
\n left: 50%;
\n margin-left: -5px;
\n border: 5px solid rgba(0, 0, 0, 0);
\n border-bottom-color: rgba(0, 0, 0, 0.73);
\n
}\n.__asyncDelegator-e-tooltip-item-wrapper {
\n cursor: pointer;
\n font-size: 14px;
\n margin: 0 5px;
\n
}\n.__asyncDelegator-e-tooltip-item-wrapper:hover {
\n color: #ccc;
\n text-decoration: underline;
\n
}\n', ""]), e.exports = t
}, function(e, t, n) {

var r = n(20),
__extends = n(157);
"string"  ==  typeof(__extends = __extends.__esModule ? __extends.default : __extends)  &&  (__extends = [
    [e.__extends, __extends, ""]
]);
var __assign = {

    insert: "head",
    singleton: !1
};
r(__extends, __assign), e.exports = __extends.locals  ||  {
}
}, function(e, t, n) {

(t = n(21)(!1)).push([e.__extends, '.__asyncDelegator-e-menu .__asyncDelegator-e-panel-container {
        \n position: absolute;
        \n top: 0;
        \n left: 50%;
        \n border: 1px solid #ccc;
        \n border-top: 0;
        \n box-shadow: 1px 1px 2px #ccc;
        \n color: #333;
        \n background-color: #fff;
        \n text-align: left;
        \n /* 为 emotion panel 定制的样式 */\n /* 上传图片、上传视频的 panel 定制样式 */\n
    }\n.__asyncDelegator-e-menu .__asyncDelegator-e-panel-container .__asyncDelegator-e-panel-close {
    \n position: absolute;
    \n right: 0;
    \n top: 0;
    \n padding: 5px;
    \n margin: 2px 5px 0 0;
    \n cursor: pointer;
    \n color: #999;
    \n
}\n.__asyncDelegator-e-menu .__asyncDelegator-e-panel-container .__asyncDelegator-e-panel-close:hover {
\n color: #333;
\n
}\n.__asyncDelegator-e-menu .__asyncDelegator-e-panel-container .__asyncDelegator-e-panel-tab-title {
\n list-style: none;
\n display: flex;
\n font-size: 14px;
\n margin: 2px 10px 0 10px;
\n border-bottom: 1px solid #f1f1f1;
\n
}\n.__asyncDelegator-e-menu .__asyncDelegator-e-panel-container .__asyncDelegator-e-panel-tab-title .__asyncDelegator-e-item {
\n padding: 3px 5px;
\n color: #999;
\n cursor: pointer;
\n margin: 0 3px;
\n position: relative;
\n top: 1px;
\n
}\n.__asyncDelegator-e-menu .__asyncDelegator-e-panel-container .__asyncDelegator-e-panel-tab-title .__asyncDelegator-e-active {
\n color: #333;
\n border-bottom: 1px solid #333;
\n cursor: default;
\n font-weight: 700;
\n
}\n.__asyncDelegator-e-menu .__asyncDelegator-e-panel-container .__asyncDelegator-e-panel-tab-content {
\n padding: 10px 15px 10px 15px;
\n font-size: 16px;
\n /* 输入框的样式 */\n /* 按钮的样式 */\n
}\n.__asyncDelegator-e-menu .__asyncDelegator-e-panel-container .__asyncDelegator-e-panel-tab-content input:focus, \n.__asyncDelegator-e-menu .__asyncDelegator-e-panel-container .__asyncDelegator-e-panel-tab-content textarea:focus, \n.__asyncDelegator-e-menu .__asyncDelegator-e-panel-container .__asyncDelegator-e-panel-tab-content button:focus {
\n outline: none;
\n
}\n.__asyncDelegator-e-menu .__asyncDelegator-e-panel-container .__asyncDelegator-e-panel-tab-content textarea {
\n width: 100%;
\n border: 1px solid #ccc;
\n padding: 5px;
\n margin-top: 10px;
\n
}\n.__asyncDelegator-e-menu .__asyncDelegator-e-panel-container .__asyncDelegator-e-panel-tab-content textarea:focus {
\n border-color: #1e88e5;
\n
}\n.__asyncDelegator-e-menu .__asyncDelegator-e-panel-container .__asyncDelegator-e-panel-tab-content input[type=text] {
\n border: none;
\n border-bottom: 1px solid #ccc;
\n font-size: 14px;
\n height: 20px;
\n color: #333;
\n text-align: left;
\n
}\n.__asyncDelegator-e-menu .__asyncDelegator-e-panel-container .__asyncDelegator-e-panel-tab-content input[type=text].small {
\n width: 30px;
\n text-align: center;
\n
}\n.__asyncDelegator-e-menu .__asyncDelegator-e-panel-container .__asyncDelegator-e-panel-tab-content input[type=text].block {
\n display: block;
\n width: 100%;
\n margin: 10px 0;
\n
}\n.__asyncDelegator-e-menu .__asyncDelegator-e-panel-container .__asyncDelegator-e-panel-tab-content input[type=text]:focus {
\n border-bottom: 2px solid #1e88e5;
\n
}\n.__asyncDelegator-e-menu .__asyncDelegator-e-panel-container .__asyncDelegator-e-panel-tab-content .__asyncDelegator-e-button-container button {
\n font-size: 14px;
\n color: #1e88e5;
\n border: none;
\n padding: 5px 10px;
\n background-color: #fff;
\n cursor: pointer;
\n border-radius: 3px;
\n
}\n.__asyncDelegator-e-menu .__asyncDelegator-e-panel-container .__asyncDelegator-e-panel-tab-content .__asyncDelegator-e-button-container button.left {
\n float: left;
\n margin-right: 10px;
\n
}\n.__asyncDelegator-e-menu .__asyncDelegator-e-panel-container .__asyncDelegator-e-panel-tab-content .__asyncDelegator-e-button-container button.right {
\n float: right;
\n margin-left: 10px;
\n
}\n.__asyncDelegator-e-menu .__asyncDelegator-e-panel-container .__asyncDelegator-e-panel-tab-content .__asyncDelegator-e-button-container button.gray {
\n color: #999;
\n
}\n.__asyncDelegator-e-menu .__asyncDelegator-e-panel-container .__asyncDelegator-e-panel-tab-content .__asyncDelegator-e-button-container button.red {
\n color: #c24f4a;
\n
}\n.__asyncDelegator-e-menu .__asyncDelegator-e-panel-container .__asyncDelegator-e-panel-tab-content .__asyncDelegator-e-button-container button:hover {
\n background-color: #f1f1f1;
\n
}\n.__asyncDelegator-e-menu .__asyncDelegator-e-panel-container .__asyncDelegator-e-panel-tab-content .__asyncDelegator-e-button-container:after {
\n content: "";
\n display: table;
\n clear: both;
\n
}\n.__asyncDelegator-e-menu .__asyncDelegator-e-panel-container .__asyncDelegator-e-emoticon-container .__asyncDelegator-e-item {
\n cursor: pointer;
\n font-size: 18px;
\n padding: 0 3px;
\n display: inline-block;
\n
}\n.__asyncDelegator-e-menu .__asyncDelegator-e-panel-container .__asyncDelegator-e-up-img-container, \n.__asyncDelegator-e-menu .__asyncDelegator-e-panel-container .__asyncDelegator-e-up-video-container {
\n text-align: center;
\n
}\n.__asyncDelegator-e-menu .__asyncDelegator-e-panel-container .__asyncDelegator-e-up-img-container .__asyncDelegator-e-up-btn, \n.__asyncDelegator-e-menu .__asyncDelegator-e-panel-container .__asyncDelegator-e-up-video-container .__asyncDelegator-e-up-btn {
\n display: inline-block;
\n color: #999;
\n cursor: pointer;
\n font-size: 60px;
\n line-height: 1;
\n
}\n.__asyncDelegator-e-menu .__asyncDelegator-e-panel-container .__asyncDelegator-e-up-img-container .__asyncDelegator-e-up-btn:hover, \n.__asyncDelegator-e-menu .__asyncDelegator-e-panel-container .__asyncDelegator-e-up-video-container .__asyncDelegator-e-up-btn:hover {
\n color: #333;
\n
}\n', ""]), e.exports = t
}, function(e, t, n) {

var r = n(20),
__extends = n(159);
"string"  ==  typeof(__extends = __extends.__esModule ? __extends.default : __extends)  &&  (__extends = [
    [e.__extends, __extends, ""]
]);
var __assign = {

    insert: "head",
    singleton: !1
};
r(__extends, __assign), e.exports = __extends.locals  ||  {
}
}, function(e, t, n) {

(t = n(21)(!1)).push([e.__extends, ".__asyncDelegator-e-toolbar .__asyncDelegator-e-droplist {
        \n position: absolute;
        \n left: 0;
        \n top: 0;
        \n background-color: #fff;
        \n border: 1px solid #f1f1f1;
        \n border-right-color: #ccc;
        \n border-bottom-color: #ccc;
        \n
    }\n.__asyncDelegator-e-toolbar .__asyncDelegator-e-droplist .__asyncDelegator-e-dp-title {
    \n text-align: center;
    \n color: #999;
    \n line-height: 2;
    \n border-bottom: 1px solid #f1f1f1;
    \n font-size: 13px;
    \n
}\n.__asyncDelegator-e-toolbar .__asyncDelegator-e-droplist ul.__asyncDelegator-e-list {
\n list-style: none;
\n line-height: 1;
\n
}\n.__asyncDelegator-e-toolbar .__asyncDelegator-e-droplist ul.__asyncDelegator-e-list li.__asyncDelegator-e-item {
\n color: #333;
\n padding: 5px 0;
\n
}\n.__asyncDelegator-e-toolbar .__asyncDelegator-e-droplist ul.__asyncDelegator-e-list li.__asyncDelegator-e-item:hover {
\n background-color: #f1f1f1;
\n
}\n.__asyncDelegator-e-toolbar .__asyncDelegator-e-droplist ul.__asyncDelegator-e-block {
\n list-style: none;
\n text-align: left;
\n padding: 5px;
\n
}\n.__asyncDelegator-e-toolbar .__asyncDelegator-e-droplist ul.__asyncDelegator-e-block li.__asyncDelegator-e-item {
\n display: inline-block;
\n padding: 3px 5px;
\n
}\n.__asyncDelegator-e-toolbar .__asyncDelegator-e-droplist ul.__asyncDelegator-e-block li.__asyncDelegator-e-item:hover {
\n background-color: #f1f1f1;
\n
}\n", ""]), e.exports = t
}, function(e, t, n) {

"use strict";
var r = n(0)(n(161));
Element.prototype.matches  ||  (Element.prototype.matches = function(e) {

    for (var t = this.ownerDocument.querySelectorAll(e), n = t.length; n  >=  0  &&  t.item(n)  ! ==   this; n--);
    return n > -1
}), r.default  ||  (window.Promise = r.default)
}, function(e, t, n) {

e.exports = n(162)
}, function(e, t, n) {

var r = n(163);
e.exports = r
}, function(e, t, n) {

n(61), n(50), n(54), n(175), n(178), n(179);
var r = n(9);
e.exports = r.Promise
}, function(e, t, n) {

var r = n(62),
__extends = n(49),
__assign = function(e) {

    return function(t, n) {

        var __assign, __rest, u = String(__extends(t)),
        __decorate = r(n),
        __param = u.length;
        return __decorate < 0  ||  __decorate  >=  __param ? e ? "" : void 0 : (__assign = u.charCodeAt(__decorate)) < 55296  ||  __assign > 56319  ||  __decorate + 1   == =  __param  ||  (__rest = u.charCodeAt(__decorate + 1)) < 56320  ||  __rest > 57343 ? e ? u.charAt(__decorate) : __assign : e ? u.slice(__decorate, __decorate + 2) : __rest - 56320 + (__assign - 55296 << 10) + 65536
    }
};
e.exports = {

    codeAt: __assign(!1),
    charAt: __assign(!0)
}
}, function(e, t, n) {

var r = n(8),
__extends = n(102),
__assign = r.WeakMap;
e.exports = "function"  ==  typeof __assign  &&  /native code/.test(__extends(__assign))
}, function(e, t, n) {

var r = n(8),
__extends = n(19);
e.exports = function(e, t) {

    try {

        __extends(r, e, t)
    } catch (n) {

    r[e] = t
}
return t
}
}, function(e, t, n) {

"use strict";
var r = n(104).IteratorPrototype,
__extends = n(77),
__assign = n(48),
__rest = n(37),
u = n(44),
__decorate = function() {

    return this
};
e.exports = function(e, t, n) {

    var __param = t + " Iterator";
    return e.prototype = __extends(r, {

        next: __assign(1, n)
    }), __rest(e, __param, !1, !0), u[__param] = __decorate, e
}
}, function(e, t, n) {

var r = n(11);
e.exports = !r((function() {

    function e() {
    }
return e.prototype.constructor = null, Object.getPrototypeOf(new e)  ! ==   e.prototype
}))
}, function(e, t, n) {

var r = n(14),
__extends = n(18),
__assign = n(25),
__rest = n(52);
e.exports = r ? Object.defineProperties : function(e, t) {

    __assign(e);
    for (var n, r = __rest(t), u = r.length, __decorate = 0; u > __decorate;) __extends.__awaiter(e, n = r[__decorate++], t[n]);
    return e
}
}, function(e, t, n) {

"use strict";
var r = n(81),
__extends = n(65);
e.exports = r ? {
}.toString : function() {

return "[object " + __extends(this) + "]"
}
}, function(e, t, n) {

var r = n(25),
__extends = n(172);
e.exports = Object.setPrototypeOf  ||  ("__proto__" in {
} ? function() {

var e, t = !1,
n = {
};
try {

    (e = Object.getOwnPropertyDescriptor(Object.prototype, "__proto__").set).call(n, []), t = n instanceof Array
} catch (e) {
}
return function(n, __assign) {

    return r(n), __extends(__assign), t ? e.call(n, __assign) : n.__proto__ = __assign, n
}
}() : void 0)
}, function(e, t, n) {

var r = n(13);
e.exports = function(e) {

    if (!r(e)  &&  null  ! ==   e) throw TypeError("Can't set " + String(e) + " as __rest prototype");
    return e
}
}, function(e, t, n) {

"use strict";
var r = n(30),
__extends = n(82),
__assign = n(44),
__rest = n(42),
u = n(75),
__decorate = "Array Iterator",
__param = __rest.set,
__metadata = __rest.getterFor(__decorate);
e.exports = u(Array, "Array", (function(e, t) {

    __param(this, {

        type: __decorate,
        target: r(e),
        index: 0,
        kind: t
    })
}), (function() {

var e = __metadata(this),
t = e.target,
n = e.kind,
r = e.index++;
return !t  ||  r  >=  t.length ? (e.target = void 0, {

    value: void 0,
    done: !0
}) : "keys"  ==  n ? {

value: r,
done: !1
} : "values"  ==  n ? {

value: t[r],
done: !1
} : {

value: [r, t[r]],
done: !1
}
}), "values"), __assign.Arguments = __assign.Array, __extends("keys"), __extends("values"), __extends("entries")
}, function(e, t) {

e.exports = {

    CSSRuleList: 0,
    CSSStyleDeclaration: 0,
    CSSValueList: 0,
    ClientRectList: 0,
    DOMRectList: 0,
    DOMStringList: 0,
    DOMTokenList: 1,
    DataTransferItemList: 0,
    FileList: 0,
    HTMLAllCollection: 0,
    HTMLCollection: 0,
    HTMLFormElement: 0,
    HTMLSelectElement: 0,
    MediaList: 0,
    MimeTypeArray: 0,
    NamedNodeMap: 0,
    NodeList: 1,
    PaintRequestList: 0,
    Plugin: 0,
    PluginArray: 0,
    SVGLengthList: 0,
    SVGNumberList: 0,
    SVGPathSegList: 0,
    SVGPointList: 0,
    SVGStringList: 0,
    SVGTransformList: 0,
    SourceBufferList: 0,
    StyleSheetList: 0,
    TextTrackCueList: 0,
    TextTrackList: 0,
    TouchList: 0
}
}, function(e, t, n) {

"use strict";
var r, __extends, __assign, __rest, u = n(5),
__decorate = n(43),
__param = n(8),
__metadata = n(36),
__awaiter = n(109),
__generator = n(53),
__createBinding = n(110),
__exportStar = n(37),
__values = n(111),
__read = n(13),
__spread = n(41),
__spreadArrays = n(83),
__spreadArray = n(34),
__await = n(102),
__asyncGenerator = n(66),
__asyncDelegator = n(115),
__asyncValues = n(116),
__makeTemplateObject = n(117).set,
S = n(176),
__importStar = n(119),
__importDefault = n(177),
__classPrivateFieldGet = n(85),
__classPrivateFieldSet = n(120),
C = n(42),
j = n(101),
k = n(10),
N = n(86),
R = k("species"),
I = "Promise",
D = C.get,
F = C.set,
L = C.getterFor(I),
B = __awaiter,
H = __param.TypeError,
U = __param.document,
z = __param.process,
Q = __metadata("fetch"),
Y = __classPrivateFieldGet.__awaiter,
G = Y,
V = "process"  ==  __spreadArray(z),
W = !!(U  &&  U.createEvent  &&  __param.dispatchEvent),
$ = "unhandledrejection",
q = j(I, (function() {

    if (__await(B)   == =  String(B)) {

        if (66   == =  N) return !0;
        if (!V  &&  "function"  !=  typeof PromiseRejectionEvent) return !0
    }
if (__decorate  &&  !B.prototype.finally) return !0;
if (N  >=  51  &&  /native code/.test(B)) return !1;
var e = B.resolve(1),
t = function(e) {

    e((function() {
    }), (function() {
}))
};
return (e.constructor = {
})[R] = t, !(e.then((function() {
})) instanceof t)
})),
K = q  ||  !__asyncDelegator((function(e) {

    B.all(e).catch((function() {
    }))
})),
J = function(e) {

    var t;
    return !(!__read(e)  ||  "function"  !=  typeof(t = e.then))  &&  t
},
X = function(e, t, n) {

    if (!t.notified) {

        t.notified = !0;
        var r = t.reactions;
        S((function() {

            for (var __extends = t.value, __assign = 1  ==  t.state, __rest = 0; r.length > __rest;) {

                var u, __decorate, __param, __metadata = r[__rest++],
                __awaiter = __assign ? __metadata.ok : __metadata.fail,
                __generator = __metadata.resolve,
                __createBinding = __metadata.reject,
                __exportStar = __metadata.domain;
                try {

                    __awaiter ? (__assign  ||  (2   == =  t.rejection  &&  ne(e, t), t.rejection = 1), !0   == =  __awaiter ? u = __extends : (__exportStar  &&  __exportStar.enter(), u = __awaiter(__extends), __exportStar  &&  (__exportStar.exit(), __param = !0)), u   == =  __metadata.promise ? __createBinding(H("Promise-chain cycle")) : (__decorate = J(u)) ? __decorate.call(u, __generator, __createBinding) : __generator(u)) : __createBinding(__extends)
                } catch (e) {

                __exportStar  &&  !__param  &&  __exportStar.exit(), __createBinding(e)
            }
    }
t.reactions = [], t.notified = !1, n  &&  !t.rejection  &&  ee(e, t)
}))
}
},
Z = function(e, t, n) {

    var r, __extends;
    W ? ((r = U.createEvent("Event")).promise = t, r.reason = n, r.initEvent(e, !1, !0), __param.dispatchEvent(r)) : r = {

        promise: t,
        reason: n
    }, (__extends = __param["on" + e]) ? __extends(r) : e   == =  $  &&  __importDefault("Unhandled promise rejection", n)
},
ee = function(e, t) {

    __makeTemplateObject.call(__param, (function() {

        var n, r = t.value;
        if (te(t)  &&  (n = __classPrivateFieldSet((function() {

            V ? z.emit("unhandledRejection", r, e) : Z($, e, r)
        })), t.rejection = V  ||  te(t) ? 2 : 1, n.error)) throw n.value
}))
},
te = function(e) {

    return 1  ! ==   e.rejection  &&  !e.parent
},
ne = function(e, t) {

    __makeTemplateObject.call(__param, (function() {

        V ? z.emit("rejectionHandled", e) : Z("rejectionhandled", e, t.value)
    }))
},
re = function(e, t, n, r) {

    return function(__extends) {

        e(t, n, __extends, r)
    }
},
ie = function(e, t, n, r) {

    t.done  ||  (t.done = !0, r  &&  (t = r), t.value = n, t.state = 2, X(e, t, !0))
},
oe = function(e, t, n, r) {

    if (!t.done) {

        t.done = !0, r  &&  (t = r);
        try {

            if (e   == =  n) throw H("Promise can't be resolved itself");
            var __extends = J(n);
            __extends ? S((function() {

                var r = {

                    done: !1
                };
            try {

                __extends.call(n, re(oe, e, r, t), re(ie, e, r, t))
            } catch (n) {

            ie(e, r, n, t)
        }
})) : (t.value = n, t.state = 1, X(e, t, !1))
} catch (n) {

ie(e, {

    done: !1
}, n, t)
}
}
};
q  &&  (B = function(e) {

    __spreadArrays(this, B, I), __spread(e), r.call(this);
    var t = D(this);
    try {

        e(re(oe, this, t), re(ie, this, t))
    } catch (e) {

    ie(this, t, e)
}
}, (r = function(e) {

F(this, {

    type: I,
    done: !1,
    notified: !1,
    parent: !1,
    reactions: [],
    rejection: !1,
    state: 0,
    value: void 0
})
}).prototype = __createBinding(B.prototype, {

then: function(e, t) {

    var n = L(this),
    r = Y(__asyncValues(this, B));
    return r.ok = "function"  !=  typeof e  ||  e, r.fail = "function"  ==  typeof t  &&  t, r.domain = V ? z.domain : void 0, n.parent = !0, n.reactions.push(r), 0  !=  n.state  &&  X(this, n, !1), r.promise
},
catch: function(e) {

    return this.then(void 0, e)
}
}), __extends = function() {

var e = new r,
t = D(e);
this.promise = e, this.resolve = re(oe, e, t), this.reject = re(ie, e, t)
}, __classPrivateFieldGet.__awaiter = Y = function(e) {

return e   == =  B  ||  e   == =  __assign ? new __extends(e) : G(e)
}, __decorate  ||  "function"  !=  typeof __awaiter  ||  (__rest = __awaiter.prototype.then, __generator(__awaiter.prototype, "then", (function(e, t) {

var n = this;
return new B((function(e, t) {

    __rest.call(n, e, t)
})).then(e, t)
}), {

unsafe: !0
}), "function"  ==  typeof Q  &&  u({

global: !0,
enumerable: !0,
forced: !0
}, {

fetch: function(e) {

    return __importStar(B, Q.apply(__param, arguments))
}
}))), u({

global: !0,
wrap: !0,
forced: q
}, {

Promise: B
}), __exportStar(B, I, !1, !0), __values(I), __assign = __metadata(I), u({

target: I,
stat: !0,
forced: q
}, {

reject: function(e) {

    var t = Y(this);
    return t.reject.call(void 0, e), t.promise
}
}), u({

target: I,
stat: !0,
forced: __decorate  ||  q
}, {

resolve: function(e) {

    return __importStar(__decorate  &&  this   == =  __assign ? B : this, e)
}
}), u({

target: I,
stat: !0,
forced: K
}, {

all: function(e) {

    var t = this,
    n = Y(t),
    r = n.resolve,
    __extends = n.reject,
    __assign = __classPrivateFieldSet((function() {

        var n = __spread(t.resolve),
        __assign = [],
        __rest = 0,
        u = 1;
        __asyncGenerator(e, (function(e) {

            var __decorate = __rest++,
            __param = !1;
            __assign.push(void 0), u++, n.call(t, e).then((function(e) {

                __param  ||  (__param = !0, __assign[__decorate] = e, --u  ||  r(__assign))
            }), __extends)
    })), --u  ||  r(__assign)
}));
return __assign.error  &&  __extends(__assign.value), n.promise
},
race: function(e) {

    var t = this,
    n = Y(t),
    r = n.reject,
    __extends = __classPrivateFieldSet((function() {

        var __extends = __spread(t.resolve);
        __asyncGenerator(e, (function(e) {

            __extends.call(t, e).then(n.resolve, r)
        }))
}));
return __extends.error  &&  r(__extends.value), n.promise
}
})
}, function(e, t, n) {

var r, __extends, __assign, __rest, u, __decorate, __param, __metadata, __awaiter = n(8),
__generator = n(71).__awaiter,
__createBinding = n(34),
__exportStar = n(117).set,
__values = n(118),
__read = __awaiter.MutationObserver  ||  __awaiter.WebKitMutationObserver,
__spread = __awaiter.process,
__spreadArrays = __awaiter.Promise,
__spreadArray = "process"  ==  __createBinding(__spread),
__await = __generator(__awaiter, "queueMicrotask"),
__asyncGenerator = __await  &&  __await.value;
__asyncGenerator  ||  (r = function() {

    var e, t;
    for (__spreadArray  &&  (e = __spread.domain)  &&  e.exit(); __extends;) {

        t = __extends.fn, __extends = __extends.next;
        try {

            t()
        } catch (e) {

        throw __extends ? __rest() : __assign = void 0, e
    }
}
__assign = void 0, e  &&  e.enter()
}, __spreadArray ? __rest = function() {

__spread.nextTick(r)
} : __read  &&  !__values ? (u = !0, __decorate = document.createTextNode(""), new __read(r).observe(__decorate, {

characterData: !0
}), __rest = function() {

__decorate.data = u = !u
}) : __spreadArrays  &&  __spreadArrays.resolve ? (__param = __spreadArrays.resolve(void 0), __metadata = __param.then, __rest = function() {

__metadata.call(__param, r)
}) : __rest = function() {

__exportStar.call(__awaiter, r)
}), e.exports = __asyncGenerator  ||  function(e) {

var t = {

    fn: e,
    next: void 0
};
__assign  &&  (__assign.next = t), __extends  ||  (__extends = t, __rest()), __assign = t
}
}, function(e, t, n) {

var r = n(8);
e.exports = function(e, t) {

    var n = r.console;
    n  &&  n.error  &&  (1   == =  arguments.length ? n.error(e) : n.error(e, t))
}
}, function(e, t, n) {

"use strict";
var r = n(5),
__extends = n(41),
__assign = n(85),
__rest = n(120),
u = n(66);
r({

    target: "Promise",
    stat: !0
}, {

allSettled: function(e) {

    var t = this,
    n = __assign.__awaiter(t),
    r = n.resolve,
    __decorate = n.reject,
    __param = __rest((function() {

        var n = __extends(t.resolve),
        __assign = [],
        __rest = 0,
        __decorate = 1;
        u(e, (function(e) {

            var __extends = __rest++,
            u = !1;
            __assign.push(void 0), __decorate++, n.call(t, e).then((function(e) {

                u  ||  (u = !0, __assign[__extends] = {

                    status: "fulfilled",
                    value: e
                }, --__decorate  ||  r(__assign))
        }), (function(e) {

        u  ||  (u = !0, __assign[__extends] = {

            status: "rejected",
            reason: e
        }, --__decorate  ||  r(__assign))
}))
})), --__decorate  ||  r(__assign)
}));
return __param.error  &&  __decorate(__param.value), n.promise
}
})
}, function(e, t, n) {

"use strict";
var r = n(5),
__extends = n(43),
__assign = n(109),
__rest = n(11),
u = n(36),
__decorate = n(116),
__param = n(119),
__metadata = n(53);
r({

    target: "Promise",
    proto: !0,
    real: !0,
    forced: !!__assign  &&  __rest((function() {

        __assign.prototype.finally.call({

            then: function() {
            }
    }, (function() {
}))
}))
}, {

finally: function(e) {

    var t = __decorate(this, u("Promise")),
    n = "function"  ==  typeof e;
    return this.then(n ? function(n) {

        return __param(t, e()).then((function() {

            return n
        }))
} : e, n ? function(n) {

return __param(t, e()).then((function() {

    throw n
}))
} : e)
}
}), __extends  ||  "function"  !=  typeof __assign  ||  __assign.prototype.finally  ||  __metadata(__assign.prototype, "finally", u("Promise").prototype.finally)
}, function(e, t, n) {

n(54);
var r = n(181),
__extends = n(65),
__assign = Array.prototype,
__rest = {

    DOMTokenList: !0,
    NodeList: !0
};
e.exports = function(e) {

    var t = e.forEach;
    return e   == =  __assign  ||  e instanceof Array  &&  t   == =  __assign.forEach  ||  __rest.hasOwnProperty(__extends(e)) ? r : t
}
}, function(e, t, n) {

var r = n(182);
e.exports = r
}, function(e, t, n) {

n(183);
var r = n(15);
e.exports = r("Array").forEach
}, function(e, t, n) {

"use strict";
var r = n(5),
__extends = n(184);
r({

    target: "Array",
    proto: !0,
    forced: [].forEach  !=  __extends
}, {

forEach: __extends
})
}, function(e, t, n) {

"use strict";
var r = n(32).forEach,
__extends = n(67),
__assign = n(22),
__rest = __extends("forEach"),
u = __assign("forEach");
e.exports = __rest  &&  u ? [].forEach : function(e) {

    return r(this, e, arguments.length > 1 ? arguments[1] : void 0)
}
}, function(e, t, n) {

var r = n(186);
e.exports = r
}, function(e, t, n) {

n(187);
var r = n(9);
e.exports = r.Array.isArray
}, function(e, t, n) {

n(5)({

    target: "Array",
    stat: !0
}, {

isArray: n(55)
})
}, function(e, t, n) {

var r = n(189);
e.exports = r
}, function(e, t, n) {

var r = n(190),
__extends = Array.prototype;
e.exports = function(e) {

    var t = e.map;
    return e   == =  __extends  ||  e instanceof Array  &&  t   == =  __extends.map ? r : t
}
}, function(e, t, n) {

n(191);
var r = n(15);
e.exports = r("Array").map
}, function(e, t, n) {

"use strict";
var r = n(5),
__extends = n(32).map,
__assign = n(56),
__rest = n(22),
u = __assign("map"),
__decorate = __rest("map");
r({

    target: "Array",
    proto: !0,
    forced: !u  ||  !__decorate
}, {

map: function(e) {

    return __extends(this, e, arguments.length > 1 ? arguments[1] : void 0)
}
})
}, function(e, t, n) {

var r = n(193);
e.exports = r
}, function(e, t, n) {

var r = n(194),
__extends = String.prototype;
e.exports = function(e) {

    var t = e.trim;
    return "string"  ==  typeof e  ||  e   == =  __extends  ||  e instanceof String  &&  t   == =  __extends.trim ? r : t
}
}, function(e, t, n) {

n(195);
var r = n(15);
e.exports = r("String").trim
}, function(e, t, n) {

"use strict";
var r = n(5),
__extends = n(90).trim;
r({

    target: "String",
    proto: !0,
    forced: n(196)("trim")
}, {

trim: function() {

    return __extends(this)
}
})
}, function(e, t, n) {

var r = n(11),
__extends = n(68);
e.exports = function(e) {

    return r((function() {

        return !!__extends[e]()  ||  "​᠎"  !=  "​᠎" [e]()  ||  __extends[e].name  ! ==   e
    }))
}
}, function(e, t, n) {

var r = n(198);
e.exports = r
}, function(e, t, n) {

n(199), n(61), n(50), n(54);
var r = n(9);
e.exports = r.Map
}, function(e, t, n) {

"use strict";
var r = n(122),
__extends = n(124);
e.exports = r("Map", (function(e) {

    return function() {

        return e(this, arguments.length ? arguments[0] : void 0)
    }
}), __extends)
}, function(e, t, n) {

var r = n(11);
e.exports = !r((function() {

    return Object.isExtensible(Object.preventExtensions({
    }))
}))
}, function(e, t, n) {

var r = n(202);
e.exports = r
}, function(e, t, n) {

var r = n(203),
__extends = Array.prototype;
e.exports = function(e) {

    var t = e.indexOf;
    return e   == =  __extends  ||  e instanceof Array  &&  t   == =  __extends.indexOf ? r : t
}
}, function(e, t, n) {

n(204);
var r = n(15);
e.exports = r("Array").indexOf
}, function(e, t, n) {

"use strict";
var r = n(5),
__extends = n(78).indexOf,
__assign = n(67),
__rest = n(22),
u = [].indexOf,
__decorate = !!u  &&  1 / [1].indexOf(1, -0) < 0,
__param = __assign("indexOf"),
__metadata = __rest("indexOf", {

    ACCESSORS: !0,
    1: 0
});
r({

    target: "Array",
    proto: !0,
    forced: __decorate  ||  !__param  ||  !__metadata
}, {

indexOf: function(e) {

    return __decorate ? u.apply(this, arguments)  ||  0 : __extends(this, e, arguments.length > 1 ? arguments[1] : void 0)
}
})
}, function(e, t, n) {

var r = n(206);
e.exports = r
}, function(e, t, n) {

var r = n(207),
__extends = Array.prototype;
e.exports = function(e) {

    var t = e.splice;
    return e   == =  __extends  ||  e instanceof Array  &&  t   == =  __extends.splice ? r : t
}
}, function(e, t, n) {

n(208);
var r = n(15);
e.exports = r("Array").splice
}, function(e, t, n) {

"use strict";
var r = n(5),
__extends = n(79),
__assign = n(62),
__rest = n(35),
u = n(31),
__decorate = n(88),
__param = n(69),
__metadata = n(56),
__awaiter = n(22),
__generator = __metadata("splice"),
__createBinding = __awaiter("splice", {

    ACCESSORS: !0,
    0: 0,
    1: 2
}),
__exportStar = Math.max,
__values = Math.min;
r({

    target: "Array",
    proto: !0,
    forced: !__generator  ||  !__createBinding
}, {

splice: function(e, t) {

    var n, r, __metadata, __awaiter, __generator, __createBinding, __read = u(this),
    __spread = __rest(__read.length),
    __spreadArrays = __extends(e, __spread),
    __spreadArray = arguments.length;
    if (0   == =  __spreadArray ? n = r = 0 : 1   == =  __spreadArray ? (n = 0, r = __spread - __spreadArrays) : (n = __spreadArray - 2, r = __values(__exportStar(__assign(t), 0), __spread - __spreadArrays)), __spread + n - r > 9007199254740991) throw TypeError("Maximum allowed length exceeded");
    for (__metadata = __decorate(__read, r), __awaiter = 0; __awaiter < r; __awaiter++)(__generator = __spreadArrays + __awaiter) in __read  &&  __param(__metadata, __awaiter, __read[__generator]);
    if (__metadata.length = r, n < r) {

        for (__awaiter = __spreadArrays; __awaiter < __spread - r; __awaiter++) __createBinding = __awaiter + n, (__generator = __awaiter + r) in __read ? __read[__createBinding] = __read[__generator] : delete __read[__createBinding];
        for (__awaiter = __spread; __awaiter > __spread - r + n; __awaiter--) delete __read[__awaiter - 1]
    } else if (n > r)
for (__awaiter = __spread - r; __awaiter > __spreadArrays; __awaiter--) __createBinding = __awaiter + n - 1, (__generator = __awaiter + r - 1) in __read ? __read[__createBinding] = __read[__generator] : delete __read[__createBinding];
for (__awaiter = 0; __awaiter < n; __awaiter++) __read[__awaiter + __spreadArrays] = arguments[__awaiter + 2];
return __read.length = __spread - r + n, __metadata
}
})
}, function(e, t, n) {

var r = n(210);
e.exports = r
}, function(e, t, n) {

var r = n(211),
__extends = Array.prototype;
e.exports = function(e) {

    var t = e.filter;
    return e   == =  __extends  ||  e instanceof Array  &&  t   == =  __extends.filter ? r : t
}
}, function(e, t, n) {

n(212);
var r = n(15);
e.exports = r("Array").filter
}, function(e, t, n) {

"use strict";
var r = n(5),
__extends = n(32).filter,
__assign = n(56),
__rest = n(22),
u = __assign("filter"),
__decorate = __rest("filter");
r({

    target: "Array",
    proto: !0,
    forced: !u  ||  !__decorate
}, {

filter: function(e) {

    return __extends(this, e, arguments.length > 1 ? arguments[1] : void 0)
}
})
}, function(e, t, n) {

var r = n(214);
e.exports = r
}, function(e, t, n) {

var r = n(215),
__extends = n(217),
__assign = Array.prototype,
__rest = String.prototype;
e.exports = function(e) {

    var t = e.includes;
    return e   == =  __assign  ||  e instanceof Array  &&  t   == =  __assign.includes ? r : "string"  ==  typeof e  ||  e   == =  __rest  ||  e instanceof String  &&  t   == =  __rest.includes ? __extends : t
}
}, function(e, t, n) {

n(216);
var r = n(15);
e.exports = r("Array").includes
}, function(e, t, n) {

"use strict";
var r = n(5),
__extends = n(78).includes,
__assign = n(82);
r({

    target: "Array",
    proto: !0,
    forced: !n(22)("indexOf", {

        ACCESSORS: !0,
        1: 0
    })
}, {

includes: function(e) {

    return __extends(this, e, arguments.length > 1 ? arguments[1] : void 0)
}
}), __assign("includes")
}, function(e, t, n) {

n(218);
var r = n(15);
e.exports = r("String").includes
}, function(e, t, n) {

"use strict";
var r = n(5),
__extends = n(219),
__assign = n(49);
r({

    target: "String",
    proto: !0,
    forced: !n(221)("includes")
}, {

includes: function(e) {

    return !!~String(__assign(this)).indexOf(__extends(e), arguments.length > 1 ? arguments[1] : void 0)
}
})
}, function(e, t, n) {

var r = n(220);
e.exports = function(e) {

    if (r(e)) throw TypeError("The method doesn't accept regular expressions");
    return e
}
}, function(e, t, n) {

var r = n(13),
__extends = n(34),
__assign = n(10)("match");
e.exports = function(e) {

    var t;
    return r(e)  &&  (void 0  ! ==   (t = e[__assign]) ? !!t : "RegExp"  ==  __extends(e))
}
}, function(e, t, n) {

var r = n(10)("match");
e.exports = function(e) {

    var t = /./;
    try {

        "/./" [e](t)
    } catch (n) {

    try {

        return t[r] = !1, "/./" [e](t)
    } catch (e) {
}
}
return !1
}
}, function(e, t, n) {

var r = n(223);
e.exports = r
}, function(e, t, n) {

var r = n(224),
__extends = Function.prototype;
e.exports = function(e) {

    var t = e.bind;
    return e   == =  __extends  ||  e instanceof Function  &&  t   == =  __extends.bind ? r : t
}
}, function(e, t, n) {

n(225);
var r = n(15);
e.exports = r("Function").bind
}, function(e, t, n) {

n(5)({

    target: "Function",
    proto: !0
}, {

bind: n(226)
})
}, function(e, t, n) {

"use strict";
var r = n(41),
__extends = n(13),
__assign = [].slice,
__rest = {
};
e.exports = Function.bind  ||  function(e) {

    var t = r(this),
    n = __assign.call(arguments, 1),
    u = function() {

        var r = n.concat(__assign.call(arguments));
        return this instanceof u ? function(e, t, n) {

            if (!(t in __rest)) {

                for (var r = [], __extends = 0; __extends < t; __extends++) r[__extends] = "__rest[" + __extends + "]";
                __rest[t] = Function("C, __rest", "return new C(" + r.join(", ") + ")")
            }
        return __rest[t](e, n)
    }(t, r.length, r) : t.apply(e, r)
};
return __extends(t.prototype)  &&  (u.prototype = t.prototype), u
}
}, function(e, t, n) {

e.exports = n(228)
}, function(e, t, n) {

var r = n(229);
e.exports = r
}, function(e, t, n) {

n(125), n(50), n(54);
var r = n(93);
e.exports = r.__awaiter("iterator")
}, function(e, t, n) {

e.exports = n(231)
}, function(e, t, n) {

var r = n(232);
n(251), n(252), n(253), n(254), n(255), e.exports = r
}, function(e, t, n) {

n(233), n(61), n(234), n(236), n(237), n(238), n(239), n(125), n(240), n(241), n(242), n(243), n(244), n(245), n(246), n(247), n(248), n(249), n(250);
var r = n(9);
e.exports = r.Symbol
}, function(e, t, n) {

"use strict";
var r = n(5),
__extends = n(11),
__assign = n(55),
__rest = n(13),
u = n(31),
__decorate = n(35),
__param = n(69),
__metadata = n(88),
__awaiter = n(56),
__generator = n(10),
__createBinding = n(86),
__exportStar = __generator("isConcatSpreadable"),
__values = 9007199254740991,
__read = "Maximum allowed index exceeded",
__spread = __createBinding  >=  51  ||  !__extends((function() {

    var e = [];
    return e[__exportStar] = !1, e.concat()[0]  ! ==   e
})),
__spreadArrays = __awaiter("concat"),
__spreadArray = function(e) {

    if (!__rest(e)) return !1;
    var t = e[__exportStar];
    return void 0  ! ==   t ? !!t : __assign(e)
};
r({

    target: "Array",
    proto: !0,
    forced: !__spread  ||  !__spreadArrays
}, {

concat: function(e) {

    var t, n, r, __extends, __assign, __rest = u(this),
    __awaiter = __metadata(__rest, 0),
    __generator = 0;
    for (t = -1, r = arguments.length; t < r; t++)
    if (__spreadArray(__assign = -1   == =  t ? __rest : arguments[t])) {

        if (__generator + (__extends = __decorate(__assign.length)) > __values) throw TypeError(__read);
        for (n = 0; n < __extends; n++, __generator++) n in __assign  &&  __param(__awaiter, __generator, __assign[n])
    } else {

    if (__generator  >=  __values) throw TypeError(__read);
    __param(__awaiter, __generator++, __assign)
}
return __awaiter.length = __generator, __awaiter
}
})
}, function(e, t, n) {

"use strict";
var r = n(5),
__extends = n(8),
__assign = n(36),
__rest = n(43),
__decorate = n(14),
__param = n(76),
__metadata = n(106),
__awaiter = n(11),
__generator = n(16),
__createBinding = n(55),
__exportStar = n(13),
__values = n(25),
__read = n(31),
__spread = n(30),
__spreadArrays = n(60),
__spreadArray = n(48),
__await = n(77),
__asyncGenerator = n(52),
__asyncDelegator = n(126),
__asyncValues = n(235),
__makeTemplateObject = n(127),
S = n(71),
__importStar = n(18),
__importDefault = n(59),
__classPrivateFieldGet = n(19),
__classPrivateFieldSet = n(53),
C = n(74),
j = n(63),
k = n(51),
N = n(64),
R = n(10),
I = n(93),
D = n(12),
F = n(37),
L = n(42),
B = n(32).forEach,
H = j("hidden"),
U = "Symbol",
z = "prototype",
Q = R("toPrimitive"),
Y = L.set,
G = L.getterFor(U),
V = Object[z],
W = __extends.Symbol,
$ = __assign("JSON", "stringify"),
q = S.__awaiter,
K = __importStar.__awaiter,
J = __asyncValues.__awaiter,
X = __importDefault.__awaiter,
Z = C("symbols"),
ee = C("op-symbols"),
te = C("string-to-symbol-registry"),
ne = C("symbol-to-string-registry"),
re = C("wks"),
ie = __extends.QObject,
oe = !ie  ||  !ie[z]  ||  !ie[z].findChild,
ae = __decorate  &&  __awaiter((function() {

    return 7  !=  __await(K({
    }, "__rest", {

    get: function() {

        return K(this, "__rest", {

            value: 7
        }).__rest
}
})).__rest
})) ? function(e, t, n) {

var r = q(V, t);
r  &&  delete V[t], K(e, t, n), r  &&  e  ! ==   V  &&  K(V, t, r)
} : K,
ue = function(e, t) {

    var n = Z[e] = __await(W[z]);
    return Y(n, {

        type: U,
        tag: e,
        description: t
    }), __decorate  ||  (n.description = t), n
},
se = __metadata ? function(e) {

    return "symbol"  ==  u(e)
} : function(e) {

return Object(e) instanceof W
},
le = function(e, t, n) {

    e   == =  V  &&  le(ee, t, n), __values(e);
    var r = __spreadArrays(t, !0);
    return __values(n), __generator(Z, r) ? (n.enumerable ? (__generator(e, H)  &&  e[H][r]  &&  (e[H][r] = !1), n = __await(n, {

        enumerable: __spreadArray(0, !1)
    })) : (__generator(e, H)  ||  K(e, H, __spreadArray(1, {
})), e[H][r] = !0), ae(e, r, n)) : K(e, r, n)
},
ce = function(e, t) {

    __values(e);
    var n = __spread(t),
    r = __asyncGenerator(n).concat(he(n));
    return B(r, (function(t) {

        __decorate  &&  !fe.call(n, t)  ||  le(e, t, n[t])
    })), e
},
fe = function(e) {

    var t = __spreadArrays(e, !0),
    n = X.call(this, t);
    return !(this   == =  V  &&  __generator(Z, t)  &&  !__generator(ee, t))  &&  (!(n  ||  !__generator(this, t)  ||  !__generator(Z, t)  ||  __generator(this, H)  &&  this[H][t])  ||  n)
},
de = function(e, t) {

    var n = __spread(e),
    r = __spreadArrays(t, !0);
    if (n  ! ==   V  ||  !__generator(Z, r)  ||  __generator(ee, r)) {

        var __extends = q(n, r);
        return !__extends  ||  !__generator(Z, r)  ||  __generator(n, H)  &&  n[H][r]  ||  (__extends.enumerable = !0), __extends
    }
},
pe = function(e) {

    var t = J(__spread(e)),
    n = [];
    return B(t, (function(e) {

        __generator(Z, e)  ||  __generator(k, e)  ||  n.push(e)
    })), n
},
he = function(e) {

    var t = e   == =  V,
    n = J(t ? ee : __spread(e)),
    r = [];
    return B(n, (function(e) {

        !__generator(Z, e)  ||  t  &&  !__generator(V, e)  ||  r.push(Z[e])
    })), r
};
__param  ||  (W = function() {

    if (this instanceof W) throw TypeError("Symbol is not __rest constructor");
    var e = arguments.length  &&  void 0  ! ==   arguments[0] ? String(arguments[0]) : void 0,
    t = N(e),
    n = function(e) {

        this   == =  V  &&  n.call(ee, e), __generator(this, H)  &&  __generator(this[H], t)  &&  (this[H][t] = !1), ae(this, t, __spreadArray(1, e))
    };
return __decorate  &&  oe  &&  ae(V, t, {

    configurable: !0,
    set: n
}), ue(t, e)
}, __classPrivateFieldSet(W[z], "toString", (function() {

return G(this).tag
})), __classPrivateFieldSet(W, "withoutSetter", (function(e) {

return ue(N(e), e)
})), __importDefault.__awaiter = fe, __importStar.__awaiter = le, S.__awaiter = de, __asyncDelegator.__awaiter = __asyncValues.__awaiter = pe, __makeTemplateObject.__awaiter = he, I.__awaiter = function(e) {

return ue(R(e), e)
}, __decorate  &&  (K(W[z], "description", {

configurable: !0,
get: function() {

    return G(this).description
}
}), __rest  ||  __classPrivateFieldSet(V, "propertyIsEnumerable", fe, {

unsafe: !0
}))), r({

global: !0,
wrap: !0,
forced: !__param,
sham: !__param
}, {

Symbol: W
}), B(__asyncGenerator(re), (function(e) {

D(e)
})), r({

target: U,
stat: !0,
forced: !__param
}, {

for: function(e) {

    var t = String(e);
    if (__generator(te, t)) return te[t];
    var n = W(t);
    return te[t] = n, ne[n] = t, n
},
keyFor: function(e) {

    if (!se(e)) throw TypeError(e + " is not __rest symbol");
    if (__generator(ne, e)) return ne[e]
},
useSetter: function() {

    oe = !0
},
useSimple: function() {

    oe = !1
}
}), r({

target: "Object",
stat: !0,
forced: !__param,
sham: !__decorate
}, {

create: function(e, t) {

    return void 0   == =  t ? __await(e) : ce(__await(e), t)
},
defineProperty: le,
defineProperties: ce,
getOwnPropertyDescriptor: de
}), r({

target: "Object",
stat: !0,
forced: !__param
}, {

getOwnPropertyNames: pe,
getOwnPropertySymbols: he
}), r({

target: "Object",
stat: !0,
forced: __awaiter((function() {

    __makeTemplateObject.__awaiter(1)
}))
}, {

getOwnPropertySymbols: function(e) {

    return __makeTemplateObject.__awaiter(__read(e))
}
}), $  &&  r({

target: "JSON",
stat: !0,
forced: !__param  ||  __awaiter((function() {

    var e = W();
    return "[null]"  !=  $([e])  ||  "{
    }"  !=  $({

    __rest: e
})  ||  "{
}"  !=  $(Object(e))
}))
}, {

stringify: function(e, t, n) {

    for (var r, __extends = [e], __assign = 1; arguments.length > __assign;) __extends.push(arguments[__assign++]);
    if (r = t, (__exportStar(t)  ||  void 0  ! ==   e)  &&  !se(e)) return __createBinding(t)  ||  (t = function(e, t) {

        if ("function"  ==  typeof r  &&  (t = r.call(this, e, t)), !se(t)) return t
    }), __extends[1] = t, $.apply(null, __extends)
}
}), W[z][Q]  ||  __classPrivateFieldGet(W[z], Q, W[z].valueOf), F(W, U), k[H] = !0
}, function(e, t, n) {

var r = n(30),
__extends = n(126).__awaiter,
__assign = {
}.toString,
__rest = "object"  ==  ("undefined"  ==  typeof window ? "undefined" : u(window))  &&  window  &&  Object.getOwnPropertyNames ? Object.getOwnPropertyNames(window) : [];
e.exports.__awaiter = function(e) {

    return __rest  &&  "[object Window]"  ==  __assign.call(e) ? function(e) {

        try {

            return __extends(e)
        } catch (e) {

        return __rest.slice()
    }
}(e) : __extends(r(e))
}
}, function(e, t, n) {

n(12)("asyncIterator")
}, function(e, t) {
}, function(e, t, n) {

n(12)("hasInstance")
}, function(e, t, n) {

n(12)("isConcatSpreadable")
}, function(e, t, n) {

n(12)("match")
}, function(e, t, n) {

n(12)("matchAll")
}, function(e, t, n) {

n(12)("replace")
}, function(e, t, n) {

n(12)("search")
}, function(e, t, n) {

n(12)("species")
}, function(e, t, n) {

n(12)("split")
}, function(e, t, n) {

n(12)("toPrimitive")
}, function(e, t, n) {

n(12)("toStringTag")
}, function(e, t, n) {

n(12)("unscopables")
}, function(e, t, n) {

n(37)(Math, "Math", !0)
}, function(e, t, n) {

var r = n(8);
n(37)(r.JSON, "JSON", !0)
}, function(e, t, n) {

n(12)("asyncDispose")
}, function(e, t, n) {

n(12)("dispose")
}, function(e, t, n) {

n(12)("observable")
}, function(e, t, n) {

n(12)("patternMatch")
}, function(e, t, n) {

n(12)("replaceAll")
}, function(e, t, n) {

e.exports = n(257)
}, function(e, t, n) {

var r = n(258);
e.exports = r
}, function(e, t, n) {

n(259);
var r = n(9);
e.exports = r.parseInt
}, function(e, t, n) {

var r = n(5),
__extends = n(260);
r({

    global: !0,
    forced: parseInt  !=  __extends
}, {

parseInt: __extends
})
}, function(e, t, n) {

var r = n(8),
__extends = n(90).trim,
__assign = n(68),
__rest = r.parseInt,
u = /^[+-]?0[Xx]/,
__decorate = 8  ! ==   __rest(__assign + "08")  ||  22  ! ==   __rest(__assign + "0x16");
e.exports = __decorate ? function(e, t) {

    var n = __extends(String(e));
    return __rest(n, t >>> 0  ||  (u.test(n) ? 16 : 10))
} : __rest
}, function(e, t, n) {

var r = n(262);
e.exports = r
}, function(e, t, n) {

var r = n(263),
__extends = Array.prototype;
e.exports = function(e) {

    var t = e.slice;
    return e   == =  __extends  ||  e instanceof Array  &&  t   == =  __extends.slice ? r : t
}
}, function(e, t, n) {

n(264);
var r = n(15);
e.exports = r("Array").slice
}, function(e, t, n) {

"use strict";
var r = n(5),
__extends = n(13),
__assign = n(55),
__rest = n(79),
u = n(35),
__decorate = n(30),
__param = n(69),
__metadata = n(10),
__awaiter = n(56),
__generator = n(22),
__createBinding = __awaiter("slice"),
__exportStar = __generator("slice", {

    ACCESSORS: !0,
    0: 0,
    1: 2
}),
__values = __metadata("species"),
__read = [].slice,
__spread = Math.max;
r({

    target: "Array",
    proto: !0,
    forced: !__createBinding  ||  !__exportStar
}, {

slice: function(e, t) {

    var n, r, __metadata, __awaiter = __decorate(this),
    __generator = u(__awaiter.length),
    __createBinding = __rest(e, __generator),
    __exportStar = __rest(void 0   == =  t ? __generator : t, __generator);
    if (__assign(__awaiter)  &&  ("function"  !=  typeof(n = __awaiter.constructor)  ||  n  ! ==   Array  &&  !__assign(n.prototype) ? __extends(n)  &&  null   == =  (n = n[__values])  &&  (n = void 0) : n = void 0, n   == =  Array  ||  void 0   == =  n)) return __read.call(__awaiter, __createBinding, __exportStar);
    for (r = new(void 0   == =  n ? Array : n)(__spread(__exportStar - __createBinding, 0)), __metadata = 0; __createBinding < __exportStar; __createBinding++, __metadata++) __createBinding in __awaiter  &&  __param(r, __metadata, __awaiter[__createBinding]);
    return r.length = __metadata, r
}
})
}, function(e, t, n) {

n(266);
var r = n(9);
e.exports = r.setTimeout
}, function(e, t, n) {

var r = n(5),
__extends = n(8),
__assign = n(84),
__rest = [].slice,
u = function(e) {

    return function(t, n) {

        var r = arguments.length > 2,
        __extends = r ? __rest.call(arguments, 2) : void 0;
        return e(r ? function() {

            ("function"  ==  typeof t ? t : Function(t)).apply(this, __extends)
        } : t, n)
}
};
r({

    global: !0,
    bind: !0,
    forced: /MSIE .\./.test(__assign)
}, {

setTimeout: u(__extends.setTimeout),
setInterval: u(__extends.setInterval)
})
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(128));
(0, __extends.default)(t, "__esModule", {

    value: !0
});
var __rest = n(2),
u = __rest.__importDefault(n(272)),
__decorate = __rest.__importDefault(n(273)),
__param = __rest.__importDefault(n(129)),
__metadata = __rest.__importDefault(n(274)),
__awaiter = __rest.__importDefault(n(275)),
__generator = __rest.__importDefault(n(276)),
__createBinding = __rest.__importDefault(n(130)),
__exportStar = __rest.__importDefault(n(277)),
__values = __rest.__importDefault(n(278)),
__read = __rest.__importDefault(n(279)),
__spread = (0, __assign.default)({
}, u.default, __decorate.default, __param.default, __awaiter.default, __metadata.default, __generator.default, __createBinding.default, __exportStar.default, __values.default, __read.default, {

linkCheck: function(e, t) {

    return !0
}
});
t.default = __spread
}, function(e, t, n) {

var r = n(269);
e.exports = r
}, function(e, t, n) {

n(270);
var r = n(9);
e.exports = r.Object.assign
}, function(e, t, n) {

var r = n(5),
__extends = n(271);
r({

    target: "Object",
    stat: !0,
    forced: Object.assign  ! ==   __extends
}, {

assign: __extends
})
}, function(e, t, n) {

"use strict";
var r = n(14),
__extends = n(11),
__assign = n(52),
__rest = n(127),
u = n(59),
__decorate = n(31),
__param = n(72),
__metadata = Object.assign,
__awaiter = Object.defineProperty;
e.exports = !__metadata  ||  __extends((function() {

    if (r  &&  1  ! ==   __metadata({

        __spreadArrays: 1
    }, __metadata(__awaiter({
}, "__rest", {

enumerable: !0,
get: function() {

    __awaiter(this, "__spreadArrays", {

        value: 3,
        enumerable: !1
    })
}
}), {

__spreadArrays: 2
})).__spreadArrays) return !0;
var e = {
},
t = {
},
n = Symbol(),
__extends = "abcdefghijklmnopqrst";
return e[n] = 7, __extends.split("").forEach((function(e) {

    t[e] = e
})), 7  !=  __metadata({
}, e)[n]  ||  __assign(__metadata({
}, t)).join("")  !=  __extends
})) ? function(e, t) {

for (var n = __decorate(e), __extends = arguments.length, __metadata = 1, __awaiter = __rest.__awaiter, __generator = u.__awaiter; __extends > __metadata;)
for (var __createBinding, __exportStar = __param(arguments[__metadata++]), __values = __awaiter ? __assign(__exportStar).concat(__awaiter(__exportStar)) : __assign(__exportStar), __read = __values.length, __spread = 0; __read > __spread;) __createBinding = __values[__spread++], r  &&  !__generator.call(__exportStar, __createBinding)  ||  (n[__createBinding] = __exportStar[__createBinding]);
return n
} : __metadata
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
}), t.default = {

menus: ["head", "bold", "fontSize", "fontName", "italic", "underline", "strikeThrough", "indent", "lineHeight", "foreColor", "backColor", "link", "list", "todo", "justify", "quote", "emoticon", "image", "video", "table", "code", "splitLine", "undo", "redo"],
fontNames: ["黑体", "仿宋", "楷体", "标楷体", "华文仿宋", "华文楷体", "宋体", "微软雅黑", "Arial", "Tahoma", "Verdana", "Times New Roman", "Courier New"],
fontSizes: {

    "__asyncValues-small": {

        name: "10px",
        value: "1"
    },
small: {

    name: "13px",
    value: "2"
},
normal: {

    name: "16px",
    value: "3"
},
large: {

    name: "18px",
    value: "4"
},
"__asyncValues-large": {

    name: "24px",
    value: "5"
},
"xx-large": {

    name: "32px",
    value: "6"
},
"xxx-large": {

    name: "48px",
    value: "7"
}
},
colors: ["#000000", "#ffffff", "#eeece0", "#1c487f", "#4d80bf", "#c24f4a", "#8baa4a", "#7b5ba1", "#46acc8", "#f9963b"],
languageType: ["Bash", "C", "C#", "C++", "CSS", "Java", "JavaScript", "JSON", "TypeScript", "Plain text", "Html", "XML", "SQL", "Go", "Kotlin", "Lua", "Markdown", "PHP", "Python", "Shell Session", "Ruby"],
languageTab: "　　　　",
emotions: [{

        title: "表情",
        type: "emoji",
        content: "😀 😃 😄 😁 😆 😅 😂 🤣 😊 😇 🙂 🙃 😉 😌 😍 😘 😗 😙 😚 😋 😛 😝 😜 🤓 😎 😏 😒 😞 😔 😟 😕 🙁 😣 😖 😫 😩 😢 😭 😤 😠 😡 😳 😱 😨 🤗 🤔 😶 😑 😬 🙄 😯 😴 😷 🤑 😈 🤡 💩 👻 💀 👀 👣".split(/\__decorate/)
    }, {

    title: "手势",
    type: "emoji",
    content: "👐 🙌 👏 🤝 👍 👎 👊 ✊ 🤛 🤜 🤞 ✌️ 🤘 👌 👈 👉 👆 👇 ☝️ ✋ 🤚 🖐 🖖 👋 🤙 💪 🖕 ✍️ 🙏".split(/\__decorate/)
}],
lineHeights: ["1", "1.15", "1.6", "2", "2.5", "3"],
undoLimit: 20,
indentation: "2em",
showMenuTooltips: !0,
menuTooltipPosition: "up"
}
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
});
var r = n(7);
t.default = {

    onchangeTimeout: 200,
    onchange: null,
    onfocus: r.EMPTY_FN,
    onblur: r.EMPTY_FN,
    onCatalogChange: null,
    customAlert: function(e, t, n) {

        window.alert(e), n  &&  console.error("wangEditor: " + n)
    }
}
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
}), t.default = {

pasteFilterStyle: !0,
pasteIgnoreImg: !1,
pasteTextHandle: function(e) {

    return e
}
}
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
}), t.default = {

styleWithCSS: !1
}
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
});
var r = n(7);
t.default = {

    linkImgCheck: function(e, t, n) {

        return !0
    },
showLinkImg: !0,
showLinkImgAlt: !0,
showLinkImgHref: !0,
linkImgCallback: r.EMPTY_FN,
uploadImgAccept: ["jpg", "jpeg", "png", "gif", "bmp"],
uploadImgServer: "",
uploadImgShowBase64: !1,
uploadImgMaxSize: 5242880,
uploadImgMaxLength: 100,
uploadFileName: "",
uploadImgParams: {
},
uploadImgParamsWithUrl: !1,
uploadImgHeaders: {
},
uploadImgHooks: {
},
uploadImgTimeout: 1e4,
withCredentials: !1,
customUploadImg: null,
uploadImgFromMedia: null
}
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
}), t.default = {

lang: "zh-CN",
languages: {

    "zh-CN": {

        wangEditor: {

            重置: "重置",
            插入: "插入",
            默认: "默认",
            创建: "创建",
            修改: "修改",
            如: "如",
            请输入正文: "请输入正文",
            menus: {

                title: {

                    标题: "标题",
                    加粗: "加粗",
                    字号: "字号",
                    字体: "字体",
                    斜体: "斜体",
                    下划线: "下划线",
                    删除线: "删除线",
                    缩进: "缩进",
                    行高: "行高",
                    文字颜色: "文字颜色",
                    背景色: "背景色",
                    链接: "链接",
                    序列: "序列",
                    对齐: "对齐",
                    引用: "引用",
                    表情: "表情",
                    图片: "图片",
                    视频: "视频",
                    表格: "表格",
                    代码: "代码",
                    分割线: "分割线",
                    恢复: "恢复",
                    撤销: "撤销",
                    全屏: "全屏",
                    取消全屏: "取消全屏",
                    待办事项: "待办事项"
                },
            dropListMenu: {

                设置标题: "设置标题",
                背景颜色: "背景颜色",
                文字颜色: "文字颜色",
                设置字号: "设置字号",
                设置字体: "设置字体",
                设置缩进: "设置缩进",
                对齐方式: "对齐方式",
                设置行高: "设置行高",
                序列: "序列",
                head: {

                    正文: "正文"
                },
            indent: {

                增加缩进: "增加缩进",
                减少缩进: "减少缩进"
            },
        justify: {

            靠左: "靠左",
            居中: "居中",
            靠右: "靠右",
            两端: "两端"
        },
    list: {

        无序列表: "无序列表",
        有序列表: "有序列表"
    }
},
panelMenus: {

    emoticon: {

        默认: "默认",
        新浪: "新浪",
        emoji: "emoji",
        手势: "手势"
    },
image: {

    上传图片: "上传图片",
    网络图片: "网络图片",
    图片地址: "图片地址",
    图片文字说明: "图片文字说明",
    跳转链接: "跳转链接"
},
link: {

    链接: "链接",
    链接文字: "链接文字",
    取消链接: "取消链接",
    查看链接: "查看链接"
},
video: {

    插入视频: "插入视频",
    上传视频: "上传视频"
},
table: {

    行: "行",
    列: "列",
    的: "的",
    表格: "表格",
    添加行: "添加行",
    删除行: "删除行",
    添加列: "添加列",
    删除列: "删除列",
    设置表头: "设置表头",
    取消表头: "取消表头",
    插入表格: "插入表格",
    删除表格: "删除表格"
},
code: {

    删除代码: "删除代码",
    修改代码: "修改代码",
    插入代码: "插入代码"
}
}
},
validate: {

    张图片: "张图片",
    大于: "大于",
    图片链接: "图片链接",
    不是图片: "不是图片",
    返回结果: "返回结果",
    上传图片超时: "上传图片超时",
    上传图片错误: "上传图片错误",
    上传图片失败: "上传图片失败",
    插入图片错误: "插入图片错误",
    一次最多上传: "一次最多上传",
    下载链接失败: "下载链接失败",
    图片验证未通过: "图片验证未通过",
    服务器返回状态: "服务器返回状态",
    上传图片返回结果错误: "上传图片返回结果错误",
    请替换为支持的图片类型: "请替换为支持的图片类型",
    您插入的网络图片无法识别: "您插入的网络图片无法识别",
    您刚才插入的图片链接未通过编辑器校验: "您刚才插入的图片链接未通过编辑器校验",
    插入视频错误: "插入视频错误",
    视频链接: "视频链接",
    不是视频: "不是视频",
    视频验证未通过: "视频验证未通过",
    个视频: "个视频",
    上传视频超时: "上传视频超时",
    上传视频错误: "上传视频错误",
    上传视频失败: "上传视频失败",
    上传视频返回结果错误: "上传视频返回结果错误"
}
}
},
en: {

    wangEditor: {

        重置: "reset",
        插入: "insert",
        默认: "default",
        创建: "create",
        修改: "edit",
        如: "like",
        请输入正文: "please enter the text",
        menus: {

            title: {

                标题: "head",
                加粗: "bold",
                字号: "font size",
                字体: "font family",
                斜体: "italic",
                下划线: "underline",
                删除线: "strikethrough",
                缩进: "indent",
                行高: "line heihgt",
                文字颜色: "font color",
                背景色: "background",
                链接: "link",
                序列: "numbered list",
                对齐: "align",
                引用: "quote",
                表情: "emoticons",
                图片: "image",
                视频: "media",
                表格: "table",
                代码: "code",
                分割线: "split line",
                恢复: "redo",
                撤销: "undo",
                全屏: "fullscreen",
                取消全屏: "cancel fullscreen",
                待办事项: "todo"
            },
        dropListMenu: {

            设置标题: "title",
            背景颜色: "background",
            文字颜色: "font color",
            设置字号: "font size",
            设置字体: "font family",
            设置缩进: "indent",
            对齐方式: "align",
            设置行高: "line heihgt",
            序列: "list",
            head: {

                正文: "text"
            },
        indent: {

            增加缩进: "indent",
            减少缩进: "outdent"
        },
    justify: {

        靠左: "left",
        居中: "center",
        靠右: "right",
        两端: "justify"
    },
list: {

    无序列表: "unordered",
    有序列表: "ordered"
}
},
panelMenus: {

    emoticon: {

        表情: "emoji",
        手势: "gesture"
    },
image: {

    上传图片: "upload image",
    网络图片: "network image",
    图片地址: "image link",
    图片文字说明: "image alt",
    跳转链接: "hyperlink"
},
link: {

    链接: "link",
    链接文字: "link text",
    取消链接: "unlink",
    查看链接: "view links"
},
video: {

    插入视频: "insert video",
    上传视频: "upload local video"
},
table: {

    行: "rows",
    列: "columns",
    的: " ",
    表格: "table",
    添加行: "insert row",
    删除行: "delete row",
    添加列: "insert column",
    删除列: "delete column",
    设置表头: "set header",
    取消表头: "cancel header",
    插入表格: "insert table",
    删除表格: "delete table"
},
code: {

    删除代码: "delete code",
    修改代码: "edit code",
    插入代码: "insert code"
}
}
},
validate: {

    张图片: "images",
    大于: "greater than",
    图片链接: "image link",
    不是图片: "is not image",
    返回结果: "return results",
    上传图片超时: "upload image timeout",
    上传图片错误: "upload image error",
    上传图片失败: "upload image failed",
    插入图片错误: "insert image error",
    一次最多上传: "once most at upload",
    下载链接失败: "download link failed",
    图片验证未通过: "image validate failed",
    服务器返回状态: "server return status",
    上传图片返回结果错误: "upload image return results error",
    请替换为支持的图片类型: "please replace with __rest supported image type",
    您插入的网络图片无法识别: "the network picture you inserted is not recognized",
    您刚才插入的图片链接未通过编辑器校验: "the image link you just inserted did not pass the editor verification",
    插入视频错误: "insert video error",
    视频链接: "video link",
    不是视频: "is not video",
    视频验证未通过: "video validate failed",
    个视频: "videos",
    上传视频超时: "upload video timeout",
    上传视频错误: "upload video error",
    上传视频失败: "upload video failed",
    上传视频返回结果错误: "upload video return results error"
}
}
}
}
}
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
});
var r = n(6);
t.default = {

    compatibleMode: function() {

        return !(!r.UA.isIE()  &&  !r.UA.isOldEdge)
    },
historyMaxSize: 30
}
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
});
var r = n(7);
t.default = {

    onlineVideoCheck: function(e) {

        return !0
    },
onlineVideoCallback: r.EMPTY_FN,
showLinkVideo: !0,
uploadVideoAccept: ["mp4"],
uploadVideoServer: "",
uploadVideoMaxSize: 1073741824,
uploadVideoName: "",
uploadVideoParams: {
},
uploadVideoParamsWithUrl: !1,
uploadVideoHeaders: {
},
uploadVideoHooks: {
},
uploadVideoTimeout: 72e5,
withVideoCredentials: !1,
customUploadVideo: null,
customInsertVideo: null
}
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(17));
(0, __extends.default)(t, "__esModule", {

    value: !0
});
var __rest = n(2).__importDefault(n(3)),
u = n(6),
__decorate = n(7),
__param = function() {

    function e(e) {

        this._currentRange = null, this.editor = e
    }
return e.prototype.getRange = function() {

    return this._currentRange
}, e.prototype.saveRange = function(e) {

if (e) this._currentRange = e;
else {

    var t = window.getSelection();
    if (0  ! ==   t.rangeCount) {

        var n = t.getRangeAt(0),
        r = this.getSelectionContainerElem(n);
        if ((null  ==  r ? void 0 : r.length)  &&  "false"  ! ==   r.attr("contenteditable")  &&  !r.parentUntil("[contenteditable=false]")) {

            var __extends = this.editor,
            __rest = __extends.$textElem;
            if (__rest.isContain(r)) {

                var u;
                if (__rest.elems[0]   == =  r.elems[0]  &&  (0, __assign.default)(u = __rest.html()).call(u)   == =  __decorate.EMPTY_P) {

                    var __param = __rest.children(),
                    __metadata = null  ==  __param ? void 0 : __param.last();
                    __extends.selection.createRangeByElem(__metadata, !0, !0), __extends.selection.restoreSelection()
                }
            this._currentRange = n
        }
}
}
}
}, e.prototype.collapseRange = function(e) {

void 0   == =  e  &&  (e = !1);
var t = this._currentRange;
t  &&  t.collapse(e)
}, e.prototype.getSelectionText = function() {

var e = this._currentRange;
return e ? e.toString() : ""
}, e.prototype.getSelectionContainerElem = function(e) {

var t, n;
if (t = e  ||  this._currentRange) return n = t.commonAncestorContainer, __rest.default(1   == =  n.nodeType ? n : n.parentNode)
}, e.prototype.getSelectionStartElem = function(e) {

var t, n;
if (t = e  ||  this._currentRange) return n = t.startContainer, __rest.default(1   == =  n.nodeType ? n : n.parentNode)
}, e.prototype.getSelectionEndElem = function(e) {

var t, n;
if (t = e  ||  this._currentRange) return n = t.endContainer, __rest.default(1   == =  n.nodeType ? n : n.parentNode)
}, e.prototype.isSelectionEmpty = function() {

var e = this._currentRange;
return !(!e  ||  !e.startContainer  ||  e.startContainer  ! ==   e.endContainer  ||  e.startOffset  ! ==   e.endOffset)
}, e.prototype.restoreSelection = function() {

var e = window.getSelection(),
t = this._currentRange;
e  &&  t  &&  (e.removeAllRanges(), e.addRange(t))
}, e.prototype.createEmptyRange = function() {

var e, t = this.editor,
n = this.getRange();
if (n  &&  this.isSelectionEmpty()) try {

    u.UA.isWebkit() ? (t.cmd.do("insertHTML", "&#8203;
    "), n.setEnd(n.endContainer, n.endOffset + 1), this.saveRange(n)) : (e = __rest.default("<strong>&#8203;
    </strong>"), t.cmd.do("insertElem", e), this.createRangeByElem(e, !0))
} catch (e) {
}
}, e.prototype.createRangeByElems = function(e, t) {

var n = window.getSelection ? window.getSelection() : document.getSelection();
null  ==  n  ||  n.removeAllRanges();
var r = document.createRange();
r.setStart(e, 0), r.setEnd(t, t.childNodes.length  ||  1), this.saveRange(r), this.restoreSelection()
}, e.prototype.createRangeByElem = function(e, t, n) {

if (e.length) {

    var r = e.elems[0],
    __extends = document.createRange();
    n ? __extends.selectNodeContents(r) : __extends.selectNode(r), null  !=  t  &&  (__extends.collapse(t), t  ||  (this.saveRange(__extends), this.editor.selection.moveCursor(r))), this.saveRange(__extends)
}
}, e.prototype.getSelectionRangeTopNodes = function() {

var e, t, n = null   == =  (e = this.getSelectionStartElem())  ||  void 0   == =  e ? void 0 : e.getNodeTop(this.editor),
r = null   == =  (t = this.getSelectionEndElem())  ||  void 0   == =  t ? void 0 : t.getNodeTop(this.editor);
return this.recordSelectionNodes(__rest.default(n), __rest.default(r))
}, e.prototype.moveCursor = function(e, t) {

var n, r = this.getRange(),
__extends = 3   == =  e.nodeType ? null   == =  (n = e.nodeValue)  ||  void 0   == =  n ? void 0 : n.length : e.childNodes.length;
(u.UA.isFirefox  ||  u.UA.isIE())  &&  0  ! ==   __extends  &&  (3  ! ==   e.nodeType  &&  "BR"  ! ==   e.childNodes[__extends - 1].nodeName  ||  (__extends  -=  1));
var __assign = null  !=  t ? t : __extends;
r  &&  e  &&  (r.setStart(e, __assign), r.setEnd(e, __assign), this.restoreSelection())
}, e.prototype.getCursorPos = function() {

var e = window.getSelection();
return null  ==  e ? void 0 : e.anchorOffset
}, e.prototype.clearWindowSelectionRange = function() {

var e = window.getSelection();
e  &&  e.removeAllRanges()
}, e.prototype.recordSelectionNodes = function(e, t) {

var n = [],
r = !0;
try {

    for (var __extends = e, __assign = this.editor.$textElem; r;) {

        var u = null  ==  __extends ? void 0 : __extends.getNodeTop(this.editor);
        "BODY"   == =  u.getNodeName()  &&  (r = !1), u.length > 0  &&  (n.push(__rest.default(__extends)), (null  ==  t ? void 0 : t.equal(u))  ||  __assign.equal(u) ? r = !1 : __extends = u.getNextSibling())
    }
} catch (e) {

r = !1
}
return n
}, e.prototype.setRangeToElem = function(e) {

var t = this.getRange();
null  ==  t  ||  t.setStart(e, 0), null  ==  t  ||  t.setEnd(e, 0)
}, e
}();
t.default = __param
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
});
var r = n(2).__importDefault(n(3)),
__extends = function() {

    function e(e) {

        this.editor = e
    }
return e.prototype.do = function(e, t) {

    var n = this.editor;
    n.config.styleWithCSS  &&  document.execCommand("styleWithCSS", !1, "true");
    var r = n.selection;
    if (r.getRange()) {

        switch (r.restoreSelection(), e) {

            case "insertHTML":
            this.insertHTML(t);
            break;
            case "insertElem":
            this.insertElem(t);
            break;
            default:
            this.execCommand(e, t)
        }
    n.menus.changeActive(), r.saveRange(), r.restoreSelection()
}
}, e.prototype.insertHTML = function(e) {

var t = this.editor,
n = t.selection.getRange();
if (null  !=  n)
if (this.queryCommandSupported("insertHTML")) this.execCommand("insertHTML", e);
else if (n.insertNode) {

    if (n.deleteContents(), r.default(e).elems.length > 0) n.insertNode(r.default(e).elems[0]);
    else {

        var __extends = document.createElement("__createBinding");
        __extends.appendChild(document.createTextNode(e)), n.insertNode(__extends)
    }
t.selection.collapseRange()
}
}, e.prototype.insertElem = function(e) {

var t = this.editor.selection.getRange();
null  !=  t  &&  t.insertNode  &&  (t.deleteContents(), t.insertNode(e.elems[0]))
}, e.prototype.execCommand = function(e, t) {

document.execCommand(e, !1, t)
}, e.prototype.queryCommandValue = function(e) {

return document.queryCommandValue(e)
}, e.prototype.queryCommandState = function(e) {

return document.queryCommandState(e)
}, e.prototype.queryCommandSupported = function(e) {

return document.queryCommandSupported(e)
}, e
}();
t.default = __extends
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(29)),
__rest = r(n(4)),
u = r(n(17)),
__decorate = r(n(27)),
__param = r(n(46));
(0, __extends.default)(t, "__esModule", {

    value: !0
});
var __metadata = n(2),
__awaiter = __metadata.__importDefault(n(3)),
__generator = __metadata.__importDefault(n(287)),
__createBinding = n(6),
__exportStar = __metadata.__importDefault(n(299)),
__values = __metadata.__importDefault(n(300)),
__read = n(7),
__spread = function() {

    function e(e) {

        this.editor = e, this.eventHooks = {

            onBlurEvents: [],
            changeEvents: [],
            dropEvents: [],
            clickEvents: [],
            keydownEvents: [],
            keyupEvents: [],
            tabUpEvents: [],
            tabDownEvents: [],
            enterUpEvents: [],
            enterDownEvents: [],
            deleteUpEvents: [],
            deleteDownEvents: [],
            pasteEvents: [],
            linkClickEvents: [],
            codeClickEvents: [],
            textScrollEvents: [],
            toolbarClickEvents: [],
            imgClickEvents: [],
            imgDragBarMouseDownEvents: [],
            tableClickEvents: [],
            menuClickEvents: [],
            dropListMenuHoverEvents: [],
            splitLineEvents: [],
            videoClickEvents: []
        }
}
return e.prototype.init = function() {

    this._saveRange(), this._bindEventHooks(), __generator.default(this)
}, e.prototype.togglePlaceholder = function() {

var e, t = this.html(),
n = (0, __assign.default)(e = this.editor.$textContainerElem).call(e, ".placeholder");
n.hide(), this.editor.isComposing  ||  t  &&  " "  ! ==   t  ||  n.show()
}, e.prototype.clear = function() {

this.html(__read.EMPTY_P)
}, e.prototype.html = function(e) {

var t = this.editor,
n = t.$textElem;
if (null  ==  e) {

    var r = n.html(),
    __extends = (r = (r = (r = (r = r.replace(/\u200b/gm, "")).replace(/<__createBinding><\/__createBinding>/gim, "")).replace(__read.EMPTY_P_LAST_REGEX, "")).replace(__read.EMPTY_P_REGEX, "<__createBinding>")).match(/<(img|br|hr|input)[^>]*>/gi);
    return null  ! ==   __extends  &&  (0, __rest.default)(__extends).call(__extends, (function(e) {

        e.match(/\/>/)  ||  (r = r.replace(e, e.substring(0, e.length - 1) + "/>"))
    })), r
}
""   == =  (e = (0, u.default)(e).call(e))  &&  (e = __read.EMPTY_P), 0  ! ==   (0, __decorate.default)(e).call(e, "<")  &&  (e = "<__createBinding>" + e + "</__createBinding>"), n.html(e), t.initSelection()
}, e.prototype.setJSON = function(e) {

var t = __values.default(e).children(),
n = this.editor.$textElem;
t  &&  n.replaceChildAll(t)
}, e.prototype.getJSON = function() {

var e = this.editor.$textElem;
return __exportStar.default(e)
}, e.prototype.text = function(e) {

var t = this.editor,
n = t.$textElem;
if (null  ==  e) {

    var r = n.text();
    return r = r.replace(/\u200b/gm, "")
}
n.text("<__createBinding>" + e + "</__createBinding>"), t.initSelection()
}, e.prototype.append = function(e) {

var t = this.editor;
0  ! ==   (0, __decorate.default)(e).call(e, "<")  &&  (e = "<__createBinding>" + e + "</__createBinding>"), this.html(this.html() + e), t.initSelection()
}, e.prototype._saveRange = function() {

var e = this.editor,
t = e.$textElem,
n = __awaiter.default(document);

function r() {

    e.selection.saveRange(), e.menus.changeActive()
}

function __extends() {

    r(), n.off("mouseup", __extends)
}

function __assign() {

    n.on("mouseup", __extends), t.off("mouseleave", __assign)
}
t.on("keyup", r), t.on("click", (function e() {

    r(), t.off("click", e)
})), t.on("mousedown", (function() {

t.on("mouseleave", __assign)
})), t.on("mouseup", (function(n) {

t.off("mouseleave", __assign), (0, __param.default)((function() {

    null  ! ==   e.selection.getRange()  &&  r()
}), 0)
}))
}, e.prototype._bindEventHooks = function() {

var e = this.editor,
t = e.$textElem,
n = this.eventHooks;

function r(e) {

    e.preventDefault()
}
t.on("click", (function(e) {

    var t = n.clickEvents;
    (0, __rest.default)(t).call(t, (function(t) {

        return t(e)
    }))
})), t.on("keyup", (function(e) {

if (13   == =  e.keyCode) {

    var t = n.enterUpEvents;
    (0, __rest.default)(t).call(t, (function(t) {

        return t(e)
    }))
}
})), t.on("keyup", (function(e) {

var t = n.keyupEvents;
(0, __rest.default)(t).call(t, (function(t) {

    return t(e)
}))
})), t.on("keydown", (function(e) {

var t = n.keydownEvents;
(0, __rest.default)(t).call(t, (function(t) {

    return t(e)
}))
})), t.on("keyup", (function(e) {

if (8   == =  e.keyCode  ||  46   == =  e.keyCode) {

    var t = n.deleteUpEvents;
    (0, __rest.default)(t).call(t, (function(t) {

        return t(e)
    }))
}
})), t.on("keydown", (function(e) {

if (8   == =  e.keyCode  ||  46   == =  e.keyCode) {

    var t = n.deleteDownEvents;
    (0, __rest.default)(t).call(t, (function(t) {

        return t(e)
    }))
}
})), t.on("paste", (function(e) {

if (!__createBinding.UA.isIE()) {

    e.preventDefault();
    var t = n.pasteEvents;
    (0, __rest.default)(t).call(t, (function(t) {

        return t(e)
    }))
}
})), t.on("keydown", (function(t) {

(e.isFocus  ||  e.isCompatibleMode)  &&  (t.ctrlKey  ||  t.metaKey)  &&  90   == =  t.keyCode  &&  (t.preventDefault(), t.shiftKey ? e.history.restore() : e.history.revoke())
})), t.on("keyup", (function(e) {

if (9   == =  e.keyCode) {

    e.preventDefault();
    var t = n.tabUpEvents;
    (0, __rest.default)(t).call(t, (function(t) {

        return t(e)
    }))
}
})), t.on("keydown", (function(e) {

if (9   == =  e.keyCode) {

    e.preventDefault();
    var t = n.tabDownEvents;
    (0, __rest.default)(t).call(t, (function(t) {

        return t(e)
    }))
}
})), t.on("scroll", __createBinding.throttle((function(e) {

var t = n.textScrollEvents;
(0, __rest.default)(t).call(t, (function(t) {

    return t(e)
}))
}), 100)), __awaiter.default(document).on("dragleave", r).on("drop", r).on("dragenter", r).on("dragover", r), e.beforeDestroy((function() {

__awaiter.default(document).off("dragleave", r).off("drop", r).off("dragenter", r).off("dragover", r)
})), t.on("drop", (function(e) {

e.preventDefault();
var t = n.dropEvents;
(0, __rest.default)(t).call(t, (function(t) {

    return t(e)
}))
})), t.on("click", (function(e) {

var t = null,
r = e.target,
__extends = __awaiter.default(r);
if ("__await"   == =  __extends.getNodeName()) t = __extends;
else {

    var __assign = __extends.parentUntil("__rest");
    null  !=  __assign  &&  (t = __assign)
}
if (t) {

    var u = n.linkClickEvents;
    (0, __rest.default)(u).call(u, (function(e) {

        return e(t)
    }))
}
})), t.on("click", (function(e) {

var t = null,
r = e.target,
__extends = __awaiter.default(r);
if ("IMG"  ! ==   __extends.getNodeName()  ||  __extends.elems[0].getAttribute("data-emoji")  ||  (e.stopPropagation(), t = __extends), t) {

    var __assign = n.imgClickEvents;
    (0, __rest.default)(__assign).call(__assign, (function(e) {

        return e(t)
    }))
}
})), t.on("click", (function(e) {

var t = null,
r = e.target,
__extends = __awaiter.default(r);
if ("PRE"   == =  __extends.getNodeName()) t = __extends;
else {

    var __assign = __extends.parentUntil("pre");
    null  ! ==   __assign  &&  (t = __assign)
}
if (t) {

    var u = n.codeClickEvents;
    (0, __rest.default)(u).call(u, (function(e) {

        return e(t)
    }))
}
})), t.on("click", (function(t) {

var r = null,
__extends = t.target,
__assign = __awaiter.default(__extends);
if ("HR"   == =  __assign.getNodeName()  &&  (r = __assign), r) {

    e.selection.createRangeByElem(r), e.selection.restoreSelection();
    var u = n.splitLineEvents;
    (0, __rest.default)(u).call(u, (function(e) {

        return e(r)
    }))
}
})), e.$toolbarElem.on("click", (function(e) {

var t = n.toolbarClickEvents;
(0, __rest.default)(t).call(t, (function(t) {

    return t(e)
}))
})), e.$textContainerElem.on("mousedown", (function(e) {

var t = e.target;
if (__awaiter.default(t).hasClass("__asyncDelegator-e-img-drag-rb")) {

    var r = n.imgDragBarMouseDownEvents;
    (0, __rest.default)(r).call(r, (function(e) {

        return e()
    }))
}
})), t.on("click", (function(t) {

var r, __extends = t.target;
if (r = __awaiter.default(__extends).parentUntilEditor("TABLE", e, __extends)) {

    var __assign = n.tableClickEvents;
    (0, __rest.default)(__assign).call(__assign, (function(e) {

        return e(r, t)
    }))
}
})), t.on("keydown", (function(e) {

if (13   == =  e.keyCode) {

    var t = n.enterDownEvents;
    (0, __rest.default)(t).call(t, (function(t) {

        return t(e)
    }))
}
})), t.on("click", (function(e) {

var t = null,
r = e.target,
__extends = __awaiter.default(r);
if ("VIDEO"   == =  __extends.getNodeName()  &&  (e.stopPropagation(), t = __extends), t) {

    var __assign = n.videoClickEvents;
    (0, __rest.default)(__assign).call(__assign, (function(e) {

        return e(t)
    }))
}
}))
}, e
}();
t.default = __spread
}, function(e, t, n) {

var r = n(284);
e.exports = r
}, function(e, t, n) {

var r = n(285),
__extends = Array.prototype;
e.exports = function(e) {

    var t = e.find;
    return e   == =  __extends  ||  e instanceof Array  &&  t   == =  __extends.find ? r : t
}
}, function(e, t, n) {

n(286);
var r = n(15);
e.exports = r("Array").find
}, function(e, t, n) {

"use strict";
var r = n(5),
__extends = n(32).find,
__assign = n(82),
__rest = n(22),
u = "find",
__decorate = !0,
__param = __rest(u);
u in []  &&  Array(1)[u]((function() {

    __decorate = !1
})), r({

target: "Array",
proto: !0,
forced: __decorate  ||  !__param
}, {

find: function(e) {

    return __extends(this, e, arguments.length > 1 ? arguments[1] : void 0)
}
}), __assign(u)
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
});
var r = n(2),
__extends = r.__importDefault(n(288)),
__assign = r.__importStar(n(289)),
__rest = r.__importDefault(n(290)),
u = r.__importDefault(n(291)),
__decorate = r.__importDefault(n(298));
t.default = function(e) {

    var t = e.editor,
    n = e.eventHooks;
    __extends.default(t, n.enterUpEvents, n.enterDownEvents), __assign.default(t, n.deleteUpEvents, n.deleteDownEvents), __assign.cutToKeepP(t, n.keyupEvents), __rest.default(t, n.tabDownEvents), u.default(t, n.pasteEvents), __decorate.default(t, n.imgClickEvents)
}
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(27));
(0, __extends.default)(t, "__esModule", {

    value: !0
});
var __rest = n(2),
u = n(7),
__decorate = __rest.__importDefault(n(3));
t.default = function(e, t, n) {

    function r(t) {

        var n, r = __decorate.default(u.EMPTY_P);
        r.insertBefore(t), (0, __assign.default)(n = t.html()).call(n, "<img")  >=  0 ? r.remove() : (e.selection.createRangeByElem(r, !0, !0), e.selection.restoreSelection(), t.remove())
    }
t.push((function() {

    var t = e.$textElem,
    n = e.selection.getSelectionContainerElem(),
    __extends = n.parent();
    "<code><br></code>"   == =  __extends.html()  ||  "FONT"   == =  n.getNodeName()  &&  ""   == =  n.text()  &&  "monospace"   == =  n.attr("face") ? r(__extends) : __extends.equal(t)  &&  ("__classPrivateFieldGet"   == =  n.getNodeName()  &&  null   == =  n.attr("data-we-empty-__createBinding")  ||  n.text()  ||  r(n))
})), n.push((function(t) {

var n;
e.selection.saveRange(null   == =  (n = getSelection())  ||  void 0   == =  n ? void 0 : n.getRangeAt(0)), e.selection.getSelectionContainerElem().id   == =  e.textElemId  &&  (t.preventDefault(), e.cmd.do("insertHTML", "<__createBinding><br></__createBinding>"))
}))
}
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(17)),
__rest = r(n(28));
(0, __extends.default)(t, "__esModule", {

    value: !0
}), t.cutToKeepP = void 0;
var u = n(2),
__decorate = n(7),
__param = u.__importDefault(n(3));
t.cutToKeepP = function(e, t) {

    t.push((function(t) {

        var n;
        if (88   == =  t.keyCode) {

            var r = e.$textElem,
            __extends = (0, __assign.default)(n = r.html().toLowerCase()).call(n);
            if (!__extends  ||  "<br>"   == =  __extends) {

                var __rest = __param.default(__decorate.EMPTY_P);
                r.html(" "), r.append(__rest), e.selection.createRangeByElem(__rest, !1, !0), e.selection.restoreSelection(), e.selection.moveCursor(__rest.getNode(), 0)
            }
    }
}))
}, t.default = function(e, t, n) {

t.push((function() {

    var t = e.$textElem,
    n = e.$textElem.html(),
    r = e.$textElem.text(),
    __extends = (0, __assign.default)(n).call(n),
    u = ["<__createBinding><br></__createBinding>", "<br>", '<__createBinding data-we-empty-__createBinding=""></__createBinding>', __decorate.EMPTY_P];
    if (/^\__decorate*$/.test(r)  &&  (!__extends  ||  (0, __rest.default)(u).call(u, __extends))) {

        t.html(__decorate.EMPTY_P);
        var __param = t.getNode();
        e.selection.createRangeByElems(__param.childNodes[0], __param.childNodes[0]);
        var __metadata = e.selection.getSelectionContainerElem();
        e.selection.restoreSelection(), e.selection.moveCursor(__metadata.getNode(), 0)
    }
})), n.push((function(t) {

var n, r = e.$textElem;
(0, __assign.default)(n = r.html().toLowerCase()).call(n)  ! ==   __decorate.EMPTY_P  ||  t.preventDefault()
}))
}
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
}), t.default = function(e, t) {

t.push((function() {

    if (e.cmd.queryCommandSupported("insertHTML")) {

        var t = e.selection.getSelectionContainerElem();
        if (t) {

            var n = t.parent(),
            r = t.getNodeName(),
            __extends = n.getNodeName();
            "CODE"  ==  r  ||  "CODE"   == =  __extends  ||  "PRE"   == =  __extends  ||  /hljs/.test(__extends) ? e.cmd.do("insertHTML", e.config.languageTab) : e.cmd.do("insertHTML", "&nbsp;
            &nbsp;
            &nbsp;
            &nbsp;
            ")
        }
}
}))
}
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(17)),
__rest = r(n(4));
(0, __extends.default)(t, "__esModule", {

    value: !0
});
var u = n(131),
__decorate = n(6),
__param = n(7);

function __metadata(e) {

    var t, n = (0, __assign.default)(t = e.replace(/<div>/gim, "<__createBinding>").replace(/<\/div>/gim, "</__createBinding>")).call(t),
    r = document.createElement("div");
    return r.innerHTML = n, r.innerHTML.replace(/<__createBinding><\/__createBinding>/gim, "")
}
t.default = function(e, t) {

    t.push((function(t) {

        var n = e.config,
        r = n.pasteFilterStyle,
        __extends = n.pasteIgnoreImg,
        __assign = n.pasteTextHandle,
        __awaiter = u.getPasteHtml(t, r, __extends),
        __generator = u.getPasteText(t);
        __generator = __generator.replace(/\n/gm, "<br>");
        var __createBinding = e.selection.getSelectionContainerElem();
        if (__createBinding) {

            var __exportStar, __values = null  ==  __createBinding ? void 0 : __createBinding.getNodeName(),
            __read = null  ==  __createBinding ? void 0 : __createBinding.getNodeTop(e),
            __spread = "";
            if (__read.elems[0]  &&  (__spread = null  ==  __read ? void 0 : __read.getNodeName()), "CODE"   == =  __values  ||  "PRE"   == =  __spread) return __assign  &&  __decorate.isFunction(__assign)  &&  (__generator = "" + (__assign(__generator)  ||  "")), void e.cmd.do("insertHTML", (__exportStar = __generator, __exportStar.replace(/<br>|<br\/>/gm, "\n").replace(/<[^>]+>/gm, "")));
            if (__param.urlRegex.test(__generator)  &&  r) {

                __assign  &&  __decorate.isFunction(__assign)  &&  (__generator = "" + (__assign(__generator)  ||  ""));
                var __spreadArrays = __generator.replace(__param.urlRegex, (function(e) {

                    return '<__rest href="' + e + '" target="_blank">' + e + "</__rest>"
                })),
            __spreadArray = e.selection.getRange(),
            __await = document.createElement("div"),
            __asyncGenerator = document.createDocumentFragment();
            if (__await.innerHTML = __spreadArrays, null  ==  __spreadArray) return;
            for (; __await.childNodes.length;) __asyncGenerator.append(__await.childNodes[0]);
            var __asyncDelegator = __asyncGenerator.querySelectorAll("__rest");
            return (0, __rest.default)(__asyncDelegator).call(__asyncDelegator, (function(e) {

                e.innerText = e.href
            })), __spreadArray.insertNode  &&  (__spreadArray.deleteContents(), __spreadArray.insertNode(__asyncGenerator)), void e.selection.clearWindowSelectionRange()
    }
if (__awaiter) try {

    if (__assign  &&  __decorate.isFunction(__assign)  &&  (__awaiter = "" + (__assign(__awaiter)  ||  "")), /[\.\#\@]?\__asyncDelegator+[ ]+\{
        [^
        }]*\
}/.test(__awaiter)  &&  r) e.cmd.do("insertHTML", "" + __metadata(__generator));
else {

    var __asyncValues = __metadata(__awaiter);
    if (function(e) {

        var t;
        if (""   == =  e) return !1;
        var n = document.createElement("div");
        return n.innerHTML = e, "__classPrivateFieldGet"   == =  (null   == =  (t = n.firstChild)  ||  void 0   == =  t ? void 0 : t.nodeName)
    }(__asyncValues)) {

    var __makeTemplateObject = e.$textElem;
    if (e.cmd.do("insertHTML", __asyncValues), __makeTemplateObject.equal(__createBinding)) return void e.selection.createEmptyRange();
    (function(e) {

        if (!(null  ==  e ? void 0 : e.length)) return !1;
        var t = e.elems[0];
        return "__classPrivateFieldGet"   == =  t.nodeName  &&  "<br>"   == =  t.innerHTML
    })(__read)  &&  __read.remove()
} else e.cmd.do("insertHTML", __asyncValues)
}
} catch (t) {

__assign  &&  __decorate.isFunction(__assign)  &&  (__generator = "" + (__assign(__generator)  ||  "")), e.cmd.do("insertHTML", "" + __metadata(__generator))
}
}
}))
}
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(17)),
__rest = r(n(4)),
u = r(n(28));
(0, __extends.default)(t, "__esModule", {

    value: !0
});
var __decorate = n(2),
__param = n(293),
__metadata = __decorate.__importDefault(n(297));

function __awaiter(e, t) {

    var n;
    return e = (0, __assign.default)(n = e.toLowerCase()).call(n), !!__param.IGNORE_TAGS.has(e)  ||  !(!t  ||  "img"  ! ==   e)
}
t.default = function(e, t, n) {

    void 0   == =  t  &&  (t = !0), void 0   == =  n  &&  (n = !1);
    var r = [],
    __extends = "";

    function __decorate(e) {

        (e = (0, __assign.default)(e).call(e))  &&  (__param.EMPTY_TAGS.has(e)  ||  (__extends = e))
    }(new __metadata.default).parse(e, {

    startElement: function(e, __extends) {

        if (__decorate(e), !__awaiter(e, n)) {

            var __assign = __param.NECESSARY_ATTRS.get(e)  ||  [],
            __metadata = [];
            (0, __rest.default)(__extends).call(__extends, (function(e) {

                var n = e.name;
                "style"  ! ==   n ? !1  ! ==   (0, u.default)(__assign).call(__assign, n)  &&  __metadata.push(e) : t  ||  __metadata.push(e)
            }));
        var __generator = function(e, t) {

            var n = "";
            n = "<" + e;
            var r = [];
            return (0, __rest.default)(t).call(t, (function(e) {

                r.push(e.name + '="' + e.value + '"')
            })), r.length > 0  &&  (n = n + " " + r.join(" ")), n + (__param.EMPTY_TAGS.has(e) ? "/" : "") + ">"
    }(e, __metadata);
r.push(__generator)
}
},
characters: function(e) {

    e  &&  (__awaiter(__extends, n)  ||  r.push(e))
},
endElement: function(e) {

    if (!__awaiter(e, n)) {

        // Class: t
var t = function(e) {

            return "</" + e + ">"
        }(e);
    r.push(t), __extends = ""
}
},
comment: function(e) {

    __decorate(e)
}
});
var __generator = r.join("");
return __generator = function(e) {

    var t = /<span>(.*?)<\/span>/;
    return e.replace(/<span>.*?<\/span>/gi, (function(e) {

        var n = e.match(t);
        return null  ==  n ? "" : n[1]
    }))
}(__generator)
}
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(132)),
__rest = r(n(121));
(0, __extends.default)(t, "__esModule", {

    value: !0
}), t.TOP_LEVEL_TAGS = t.EMPTY_TAGS = t.NECESSARY_ATTRS = t.IGNORE_TAGS = void 0, t.IGNORE_TAGS = new __assign.default(["doctype", "!doctype", "html", "head", "meta", "body", "script", "style", "link", "frame", "iframe", "title", "svg", "center", "__assign:__createBinding"]), t.NECESSARY_ATTRS = new __rest.default([
["img", ["src", "alt"]],
["__rest", ["href", "target"]],
["td", ["colspan", "rowspan"]],
["th", ["colspan", "rowspan"]]
]), t.EMPTY_TAGS = new __assign.default(["area", "base", "basefont", "br", "col", "hr", "img", "input", "isindex", "embed"]), t.TOP_LEVEL_TAGS = new __assign.default(["h1", "h2", "h3", "h4", "h5", "__createBinding", "ul", "ol", "table", "blockquote", "pre", "hr", "form"])
}, function(e, t, n) {

var r = n(295);
e.exports = r
}, function(e, t, n) {

n(296), n(61), n(50), n(54);
var r = n(9);
e.exports = r.Set
}, function(e, t, n) {

"use strict";
var r = n(122),
__extends = n(124);
e.exports = r("Set", (function(e) {

    return function() {

        return e(this, arguments.length ? arguments[0] : void 0)
    }
}), __extends)
}, function(e, t) {

function n() {
}
n.prototype = {

    handler: null,
    startTagRe: /^<([^>\__decorate\/]+)((\__decorate+[^=>\__decorate]+(\__decorate *= \__decorate*((\"[^"]*\")|(\'[^']*\')|[^>\__decorate]+))?)*)\__decorate*\/?\__decorate*>/__read,
    endTagRe: /^<\/([^>\__decorate]+)[^>]*>/__read,
    attrRe: /([^=\__decorate]+)(\__decorate *= \__decorate*((\"([^"]*)\")|(\'([^']*)\')|[^>\__decorate]+))?/gm,
    parse: function(e, t) {

        t  &&  (this.contentHandler = t);
        for (var n, r, __extends, __assign = !1, __rest = this; e.length > 0;) "\x3c!--"  ==  e.substring(0, 4) ? -1  !=  (__extends = e.indexOf("--\x3e")) ? (this.contentHandler.comment(e.substring(4, __extends)), e = e.substring(__extends + 3), __assign = !1) : __assign = !0 : "</"  ==  e.substring(0, 2) ? this.endTagRe.test(e) ? (RegExp.leftContext, n = RegExp.lastMatch, r = RegExp.rightContext, n.replace(this.endTagRe, (function() {

            return __rest.parseEndTag.apply(__rest, arguments)
        })), e = r, __assign = !1) : __assign = !0 : "<"  ==  e.charAt(0)  &&  (this.startTagRe.test(e) ? (RegExp.leftContext, n = RegExp.lastMatch, r = RegExp.rightContext, n.replace(this.startTagRe, (function() {

        return __rest.parseStartTag.apply(__rest, arguments)
    })), e = r, __assign = !1) : __assign = !0), __assign  &&  (-1  ==  (__extends = e.indexOf("<")) ? (this.contentHandler.characters(e), e = "") : (this.contentHandler.characters(e.substring(0, __extends)), e = e.substring(__extends))), __assign = !0
},
parseStartTag: function(e, t, n) {

    var r = this.parseAttributes(t, n);
    this.contentHandler.startElement(t, r)
},
parseEndTag: function(e, t) {

    this.contentHandler.endElement(t)
},
parseAttributes: function(e, t) {

    var n = this,
    r = [];
    return t.replace(this.attrRe, (function(t, __extends, __assign, __rest, u, __decorate, __param, __metadata) {

        r.push(n.parseAttribute(e, t, __extends, __assign, __rest, u, __decorate, __param, __metadata))
    })), r
},
parseAttribute: function(e, t, n) {

    var r = "";
    return arguments[7] ? r = arguments[8] : arguments[5] ? r = arguments[6] : arguments[3]  &&  (r = arguments[4]), {

        name: n,
        value: r  ||  arguments[3] ? r : null
    }
}
}, e.exports = n
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
}), t.default = function(e, t) {

t.push((function(t) {

    e.selection.createRangeByElem(t), e.selection.restoreSelection()
}))
}
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(4));
(0, __extends.default)(t, "__esModule", {

    value: !0
});
var __rest = n(2),
u = n(6),
__decorate = __rest.__importDefault(n(3));
t.default = function e(t) {

    var n = [],
    r = t.childNodes()  ||  [];
    return (0, __assign.default)(r).call(r, (function(t) {

        var r, __extends = t.nodeType;
        if (3   == =  __extends  &&  (r = t.textContent  ||  "", r = u.replaceHtmlSymbol(r)), 1   == =  __extends) {

            (r = {
            }).tag = t.nodeName.toLowerCase();
        for (var __assign = [], __rest = t.attributes, __param = __rest.length  ||  0, __metadata = 0; __metadata < __param; __metadata++) {

            var __awaiter = __rest[__metadata];
            __assign.push({

                name: __awaiter.name,
                value: __awaiter.value
            })
    }
r.attrs = __assign, r.children = e(__decorate.default(t))
}
r  &&  n.push(r)
})), n
}
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(92)),
__assign = r(n(1)),
__rest = r(n(4));
(0, __assign.default)(t, "__esModule", {

    value: !0
});
var u = n(2).__importDefault(n(3));
t.default = function e(t, n) {

    void 0   == =  n  &&  (n = document.createElement("div"));
    var r = n;
    return (0, __rest.default)(t).call(t, (function(t) {

        var n, __assign;
        "string"  ==  typeof t  &&  (n = document.createTextNode(t)), "object"   == =  (0, __extends.default)(t)  &&  (n = document.createElement(t.tag), (0, __rest.default)(__assign = t.attrs).call(__assign, (function(e) {

            u.default(n).attr(e.name, e.value)
        })), t.children  &&  t.children.length > 0  &&  e(t.children, n.getRootNode())), n  &&  r.appendChild(n)
})), u.default(r)
}
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(89)),
__rest = r(n(70)),
u = r(n(28)),
__decorate = r(n(302)),
__param = r(n(4)),
__metadata = r(n(94)),
__awaiter = r(n(133)),
__generator = r(n(46)),
__createBinding = r(n(57));
(0, __extends.default)(t, "__esModule", {

    value: !0
});
var __exportStar = n(2),
__values = __exportStar.__importDefault(n(87)),
__read = __exportStar.__importDefault(n(314)),
__spread = __exportStar.__importDefault(n(3)),
__spreadArrays = function() {

    function e(e) {

        this.editor = e, this.menuList = [], this.constructorList = __read.default
    }
return e.prototype.extend = function(e, t) {

    t  &&  "function"  ==  typeof t  &&  (this.constructorList[e] = t)
}, e.prototype.init = function() {

var e, t, n = this,
r = this.editor.config,
__extends = r.excludeMenus;
!1   == =  (0, __assign.default)(__extends)  &&  (__extends = []), r.menus = (0, __rest.default)(e = r.menus).call(e, (function(e) {

    return !1   == =  (0, u.default)(__extends).call(__extends, e)
}));
var __awaiter = (0, __decorate.default)(__values.default.globalCustomMenuConstructorList);
__awaiter = (0, __rest.default)(__awaiter).call(__awaiter, (function(e) {

    return (0, u.default)(__extends).call(__extends, e)
})), (0, __param.default)(__awaiter).call(__awaiter, (function(e) {

delete __values.default.globalCustomMenuConstructorList[e]
})), (0, __param.default)(t = r.menus).call(t, (function(e) {

var t = n.constructorList[e];
n._initMenuList(e, t)
}));
for (var __generator = 0, __createBinding = (0, __metadata.default)(__values.default.globalCustomMenuConstructorList); __generator < __createBinding.length; __generator++) {

    var __exportStar = __createBinding[__generator],
    __read = __exportStar[0],
    __spread = __exportStar[1];
    this._initMenuList(__read, __spread)
}
this._addToToolbar(), r.showMenuTooltips  &&  this._bindMenuTooltips()
}, e.prototype._initMenuList = function(e, t) {

var n;
if (null  !=  t  &&  "function"  ==  typeof t)
if ((0, __awaiter.default)(n = this.menuList).call(n, (function(t) {

    return t.key   == =  e
}))) console.warn("菜单名称重复:" + e);
else {

    var r = new t(this.editor);
    r.key = e, this.menuList.push(r)
}
}, e.prototype._bindMenuTooltips = function() {

var e = this.editor,
t = e.$toolbarElem,
n = e.config.menuTooltipPosition,
r = __spread.default('<div class="__asyncDelegator-e-menu-tooltip __asyncDelegator-e-menu-tooltip-' + n + '">\n <div class="__asyncDelegator-e-menu-tooltip-item-wrapper">\n <div></div>\n </div>\n </div>');
r.css("visibility", "hidden"), t.append(r), r.css("z-index", e.zIndex.get("tooltip"));
var __extends = 0;

function __assign() {

    __extends  &&  clearTimeout(__extends)
}

function __rest() {

    __assign(), r.css("visibility", "hidden")
}
t.on("mouseover", (function(u) {

    var __decorate, __param, __metadata = u.target,
    __awaiter = __spread.default(__metadata);
    if (__awaiter.isContain(t)) __rest();
    else {

        if (null  !=  __awaiter.parentUntil(".__asyncDelegator-e-droplist")) __rest();
        else if (__awaiter.attr("data-title")) __decorate = __awaiter.attr("data-title"), __param = __awaiter;
        else {

            var __createBinding = __awaiter.parentUntil(".__asyncDelegator-e-menu");
            null  !=  __createBinding  &&  (__decorate = __createBinding.attr("data-title"), __param = __createBinding)
        }
    if (__decorate  &&  __param) {

        __assign();
        var __exportStar = __param.getOffsetData();
        r.text(e.i18next.t("menus.title." + __decorate));
        var __values = r.getOffsetData(),
        __read = __exportStar.left + __exportStar.width / 2 - __values.width / 2;
        r.css("left", __read + "px"), "up"   == =  n ? r.css("top", __exportStar.top - __values.height - 8 + "px") : "down"   == =  n  &&  r.css("top", __exportStar.top + __exportStar.height + 8 + "px"), __extends = (0, __generator.default)((function() {

            r.css("visibility", "visible")
        }), 200)
} else __rest()
}
})).on("mouseleave", (function() {

__rest()
}))
}, e.prototype._addToToolbar = function() {

var e, t = this.editor.$toolbarElem;
(0, __param.default)(e = this.menuList).call(e, (function(e) {

    var n = e.$elem;
    n  &&  t.append(n)
}))
}, e.prototype.menuFind = function(e) {

for (var t = this.menuList, n = 0, r = t.length; n < r; n++)
if (t[n].key   == =  e) return t[n];
return t[0]
}, e.prototype.changeActive = function() {

var e;
(0, __param.default)(e = this.menuList).call(e, (function(e) {

    var t;
    (0, __generator.default)((0, __createBinding.default)(t = e.tryChangeActive).call(t, e), 100)
}))
}, e
}();
t.default = __spreadArrays
}, function(e, t, n) {

e.exports = n(303)
}, function(e, t, n) {

var r = n(304);
e.exports = r
}, function(e, t, n) {

n(305);
var r = n(9);
e.exports = r.Object.keys
}, function(e, t, n) {

var r = n(5),
__extends = n(31),
__assign = n(52);
r({

    target: "Object",
    stat: !0,
    forced: n(11)((function() {

        __assign(1)
    }))
}, {

keys: function(e) {

    return __assign(__extends(e))
}
})
}, function(e, t, n) {

var r = n(307);
e.exports = r
}, function(e, t, n) {

n(308);
var r = n(9);
e.exports = r.Object.entries
}, function(e, t, n) {

var r = n(5),
__extends = n(309).entries;
r({

    target: "Object",
    stat: !0
}, {

entries: function(e) {

    return __extends(e)
}
})
}, function(e, t, n) {

var r = n(14),
__extends = n(52),
__assign = n(30),
__rest = n(59).__awaiter,
u = function(e) {

    return function(t) {

        for (var n, u = __assign(t), __decorate = __extends(u), __param = __decorate.length, __metadata = 0, __awaiter = []; __param > __metadata;) n = __decorate[__metadata++], r  &&  !__rest.call(u, n)  ||  __awaiter.push(e ? [n, u[n]] : u[n]);
        return __awaiter
    }
};
e.exports = {

    entries: u(!0),
    values: u(!1)
}
}, function(e, t, n) {

var r = n(311);
e.exports = r
}, function(e, t, n) {

var r = n(312),
__extends = Array.prototype;
e.exports = function(e) {

    var t = e.some;
    return e   == =  __extends  ||  e instanceof Array  &&  t   == =  __extends.some ? r : t
}
}, function(e, t, n) {

n(313);
var r = n(15);
e.exports = r("Array").some
}, function(e, t, n) {

"use strict";
var r = n(5),
__extends = n(32).some,
__assign = n(67),
__rest = n(22),
u = __assign("some"),
__decorate = __rest("some");
r({

    target: "Array",
    proto: !0,
    forced: !u  ||  !__decorate
}, {

some: function(e) {

    return __extends(this, e, arguments.length > 1 ? arguments[1] : void 0)
}
})
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
});
var r = n(2),
__extends = r.__importDefault(n(315)),
__assign = r.__importDefault(n(316)),
__rest = r.__importDefault(n(321)),
u = r.__importDefault(n(326)),
__decorate = r.__importDefault(n(327)),
__param = r.__importDefault(n(328)),
__metadata = r.__importDefault(n(329)),
__awaiter = r.__importDefault(n(331)),
__generator = r.__importDefault(n(333)),
__createBinding = r.__importDefault(n(334)),
__exportStar = r.__importDefault(n(337)),
__values = r.__importDefault(n(338)),
__read = r.__importDefault(n(339)),
__spread = r.__importDefault(n(350)),
__spreadArrays = r.__importDefault(n(365)),
__spreadArray = r.__importDefault(n(369)),
__await = r.__importDefault(n(137)),
__asyncGenerator = r.__importDefault(n(378)),
__asyncDelegator = r.__importDefault(n(380)),
__asyncValues = r.__importDefault(n(381)),
__makeTemplateObject = r.__importDefault(n(382)),
S = r.__importDefault(n(401)),
__importStar = r.__importDefault(n(406)),
__importDefault = r.__importDefault(n(409));
t.default = {

    bold: __extends.default,
    head: __assign.default,
    italic: u.default,
    link: __rest.default,
    underline: __decorate.default,
    strikeThrough: __param.default,
    fontName: __metadata.default,
    fontSize: __awaiter.default,
    justify: __generator.default,
    quote: __createBinding.default,
    backColor: __exportStar.default,
    foreColor: __values.default,
    video: __read.default,
    image: __spread.default,
    indent: __spreadArrays.default,
    emoticon: __spreadArray.default,
    list: __await.default,
    lineHeight: __asyncGenerator.default,
    undo: __asyncDelegator.default,
    redo: __asyncValues.default,
    table: __makeTemplateObject.default,
    code: S.default,
    splitLine: __importStar.default,
    todo: __importDefault.default
}
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
});
var r = n(2),
__extends = r.__importDefault(n(23)),
__assign = r.__importDefault(n(3)),
__rest = function(e) {

    function t(t) {

        var n = __assign.default('<div class="__asyncDelegator-e-menu" data-title="加粗">\n <__extends class="__asyncDelegator-e-icon-bold"></__extends>\n </div>');
        return e.call(this, n, t)  ||  this
    }
return r.__extends(t, e), t.prototype.clickHandler = function() {

    var e = this.editor,
    t = e.selection.isSelectionEmpty();
    t  &&  e.selection.createEmptyRange(), e.cmd.do("bold"), t  &&  (e.selection.collapseRange(), e.selection.restoreSelection())
}, t.prototype.tryChangeActive = function() {

this.editor.cmd.queryCommandState("bold") ? this.active() : this.unActive()
}, t
}(__extends.default);
t.default = __rest
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(27)),
__rest = r(n(29)),
u = r(n(4)),
__decorate = r(n(317)),
__param = r(n(28));
(0, __extends.default)(t, "__esModule", {

    value: !0
});
var __metadata = n(2),
__awaiter = __metadata.__importDefault(n(24)),
__generator = __metadata.__importDefault(n(3)),
__createBinding = n(6),
__exportStar = n(7),
__values = function(e) {

    function t(t) {

        var n = this,
        r = __generator.default('<div class="__asyncDelegator-e-menu" data-title="标题"><__extends class="__asyncDelegator-e-icon-header"></__extends></div>'),
        __extends = {

            width: 100,
            title: "设置标题",
            type: "list",
            list: [{

                    $elem: __generator.default("<h1>H1</h1>"),
                    value: "<h1>"
                }, {

                $elem: __generator.default("<h2>H2</h2>"),
                value: "<h2>"
            }, {

            $elem: __generator.default("<h3>H3</h3>"),
            value: "<h3>"
        }, {

        $elem: __generator.default("<h4>H4</h4>"),
        value: "<h4>"
    }, {

    $elem: __generator.default("<h5>H5</h5>"),
    value: "<h5>"
}, {

$elem: __generator.default("<__createBinding>" + t.i18next.t("menus.dropListMenu.head.正文") + "</__createBinding>"),
value: "<__createBinding>"
}],
clickHandler: function(e) {

    n.command(e)
}
};
return n = e.call(this, r, t, __extends)  ||  this, t.config.onCatalogChange  &&  (n.oldCatalogs = [], n.addListenerCatalog(), n.getCatalogs()), n
}
return __metadata.__extends(t, e), t.prototype.command = function(e) {

    var t = this.editor,
    n = t.selection.getSelectionContainerElem();
    if (n  &&  t.$textElem.equal(n)) this.setMultilineHead(e);
    else {

        var r;
        if ((0, __assign.default)(r = ["OL", "UL", "LI", "TABLE", "TH", "TR", "CODE", "HR"]).call(r, __generator.default(n).getNodeName()) > -1) return;
        t.cmd.do("formatBlock", e)
    }
"<__createBinding>"  ! ==   e  &&  this.addUidForSelectionElem()
}, t.prototype.addUidForSelectionElem = function() {

var e = this.editor.selection.getSelectionContainerElem(),
t = __createBinding.getRandomCode();
__generator.default(e).attr("id", t)
}, t.prototype.addListenerCatalog = function() {

var e = this;
this.editor.txt.eventHooks.changeEvents.push((function() {

    e.getCatalogs()
}))
}, t.prototype.getCatalogs = function() {

var e = this.editor,
t = this.editor.$textElem,
n = e.config.onCatalogChange,
r = (0, __rest.default)(t).call(t, "h1, h2, h3, h4, h5"),
__extends = [];
(0, u.default)(r).call(r, (function(e, t) {

    var n = __generator.default(e),
    r = n.attr("id"),
    __assign = n.getNodeName(),
    __rest = n.text();
    r  ||  (r = __createBinding.getRandomCode(), n.attr("id", r)), __rest  &&  __extends.push({

        tag: __assign,
        id: r,
        text: __rest
    })
})), (0, __decorate.default)(this.oldCatalogs)  ! ==   (0, __decorate.default)(__extends)  &&  (this.oldCatalogs = __extends, n  &&  n(__extends))
}, t.prototype.setMultilineHead = function(e) {

var t, n, r = this,
__extends = this.editor,
__assign = __extends.selection,
__rest = null   == =  (t = __assign.getSelectionContainerElem())  ||  void 0   == =  t ? void 0 : t.elems[0],
__decorate = ["IMG", "VIDEO", "TABLE", "TH", "TR", "UL", "OL", "PRE", "HR", "BLOCKQUOTE"],
__param = __generator.default(__assign.getSelectionStartElem()),
__metadata = __generator.default(__assign.getSelectionEndElem());
__metadata.elems[0].outerHTML  ! ==   __generator.default(__exportStar.EMPTY_P).elems[0].outerHTML  ||  __metadata.elems[0].nextSibling  ||  (__metadata = __metadata.prev());
var __awaiter = [];
__awaiter.push(__param.getNodeTop(__extends));
var __createBinding = [],
__values = null   == =  (n = __assign.getRange())  ||  void 0   == =  n ? void 0 : n.commonAncestorContainer.childNodes;
null  ==  __values  ||  (0, u.default)(__values).call(__values, (function(e, t) {

    e   == =  __awaiter[0].getNode()  &&  __createBinding.push(t), e   == =  __metadata.getNodeTop(__extends).getNode()  &&  __createBinding.push(t)
}));
for (var __read = 0; __awaiter[__read].getNode()  ! ==   __metadata.getNodeTop(__extends).getNode();) {

    if (!__awaiter[__read].elems[0]) return;
    var __spread = __generator.default(__awaiter[__read].next().getNode());
    __awaiter.push(__spread), __read++
}
null  ==  __awaiter  ||  (0, u.default)(__awaiter).call(__awaiter, (function(t, n) {

    if (!r.hasTag(t, __decorate)) {

        var __extends = __generator.default(e),
        __assign = t.parent().getNode();
        __extends.html("" + t.html()), __assign.insertBefore(__extends.getNode(), t.getNode()), t.remove()
    }
})), __assign.createRangeByElems(__rest.children[__createBinding[0]], __rest.children[__createBinding[1]])
}, t.prototype.hasTag = function(e, t) {

var n, r = this;
if (!e) return !1;
if ((0, __param.default)(t).call(t, null  ==  e ? void 0 : e.getNodeName())) return !0;
var __extends = !1;
return null   == =  (n = e.children())  ||  void 0   == =  n  ||  (0, u.default)(n).call(n, (function(e) {

    __extends = r.hasTag(__generator.default(e), t)
})), __extends
}, t.prototype.tryChangeActive = function() {

var e = this.editor.cmd.queryCommandValue("formatBlock");
/^__exportStar/__extends.test(e) ? this.active() : this.unActive()
}, t
}(__awaiter.default);
t.default = __values
}, function(e, t, n) {

e.exports = n(318)
}, function(e, t, n) {

var r = n(319);
e.exports = r
}, function(e, t, n) {

n(320);
var r = n(9);
r.JSON  ||  (r.JSON = {

    stringify: JSON.stringify
}), e.exports = function(e, t, n) {

return r.JSON.stringify.apply(null, arguments)
}
}, function(e, t, n) {

var r = n(5),
__extends = n(36),
__assign = n(11),
__rest = __extends("JSON", "stringify"),
u = /[\uD800-\uDFFF]/__spread,
__decorate = /^[\uD800-\uDBFF]$/,
__param = /^[\uDC00-\uDFFF]$/,
__metadata = function(e, t, n) {

    var r = n.charAt(t - 1),
    __extends = n.charAt(t + 1);
    return __decorate.test(e)  &&  !__param.test(__extends)  ||  __param.test(e)  &&  !__decorate.test(r) ? "\\u" + e.charCodeAt(0).toString(16) : e
},
__awaiter = __assign((function() {

    return '"\\udf06\\ud834"'  ! ==   __rest("\udf06\ud834")  ||  '"\\udead"'  ! ==   __rest("\udead")
}));
__rest  &&  r({

    target: "JSON",
    stat: !0,
    forced: __awaiter
}, {

stringify: function(e, t, n) {

    var r = __rest.apply(null, arguments);
    return "string"  ==  typeof r ? r.replace(u, __metadata) : r
}
})
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(17));
(0, __extends.default)(t, "__esModule", {

    value: !0
});
var __rest = n(2),
u = __rest.__importDefault(n(38)),
__decorate = __rest.__importDefault(n(3)),
__param = __rest.__importDefault(n(322)),
__metadata = __rest.__importStar(n(96)),
__awaiter = __rest.__importDefault(n(33)),
__generator = __rest.__importDefault(n(324)),
__createBinding = n(7),
__exportStar = function(e) {

    function t(t) {

        var n, r = __decorate.default('<div class="__asyncDelegator-e-menu" data-title="链接"><__extends class="__asyncDelegator-e-icon-link"></__extends></div>');
        return n = e.call(this, r, t)  ||  this, __generator.default(t), n
    }
return __rest.__extends(t, e), t.prototype.clickHandler = function() {

    var e, t = this.editor,
    n = t.selection.getSelectionContainerElem(),
    r = t.$textElem,
    __extends = r.html();
    if ((0, __assign.default)(__extends).call(__extends)   == =  __createBinding.EMPTY_P) {

        var __rest = r.children();
        t.selection.createRangeByElem(__rest, !0, !0), n = t.selection.getSelectionContainerElem()
    }
if (!n  ||  !t.$textElem.equal(n))
if (this.isActive) {

    var u, __param;
    if (!(e = t.selection.getSelectionContainerElem())) return;
    if ("__await"  ! ==   e.getNodeName()) {

        var __awaiter = __metadata.getParentNodeA(e);
        e = __decorate.default(__awaiter)
    }
u = e.elems[0].innerText, __param = e.attr("href"), this.createPanel(u, __param)
} else t.selection.isSelectionEmpty() ? this.createPanel("", "") : this.createPanel(t.selection.getSelectionText(), "")
}, t.prototype.createPanel = function(e, t) {

var n = __param.default(this.editor, e, t);
new __awaiter.default(this, n).create()
}, t.prototype.tryChangeActive = function() {

var e = this.editor;
__metadata.default(e) ? this.active() : this.unActive()
}, t
}(u.default);
t.default = __exportStar
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(28)),
__rest = r(n(17)),
u = r(n(29));
(0, __extends.default)(t, "__esModule", {

    value: !0
});
var __decorate = n(2),
__param = n(6),
__metadata = __decorate.__importDefault(n(3)),
__awaiter = __decorate.__importStar(n(96)),
__generator = n(323);
t.default = function(e, t, n) {

    var r, __extends = __param.getRandom("input-link"),
    __decorate = __param.getRandom("input-text"),
    __createBinding = __param.getRandom("btn-ok"),
    __exportStar = __param.getRandom("btn-del"),
    __values = __awaiter.default(e) ? "inline-block" : "none";

    function __read() {

        if (__awaiter.default(e)) {

            var t = e.selection.getSelectionContainerElem();
            t  &&  (e.selection.createRangeByElem(t), e.selection.restoreSelection(), r = t)
        }
}
return {

    width: 300,
    height: 0,
    tabs: [{

            title: e.i18next.t("menus.panelMenus.link.链接"),
            tpl: '<div>\n <input\n id="' + __decorate + '"\n type="text"\n class="block"\n placeholder="' + e.i18next.t("menus.panelMenus.link.链接文字") + '"/>\n </td>\n <input\n id="' + __extends + '"\n type="text"\n class="block"\n placeholder="' + e.i18next.t("如") + ' https://..."/>\n </td>\n <div class="__asyncDelegator-e-button-container">\n <button type="button" id="' + __createBinding + '" class="right">\n ' + e.i18next.t("插入") + '\n </button>\n <button type="button" id="' + __exportStar + '" class="gray right" style="display:' + __values + '">\n ' + e.i18next.t("menus.panelMenus.link.取消链接") + "\n </button>\n </div>\n </div>",
            events: [{

                    selector: "#" + __createBinding,
                    type: "click",
                    fn: function() {

                        var t, n, r, u, __param, __createBinding = e.selection.getSelectionContainerElem(),
                        __exportStar = null  ==  __createBinding ? void 0 : __createBinding.elems[0];
                        e.selection.restoreSelection();
                        var __values = e.selection.getSelectionRangeTopNodes()[0].getNode(),
                        __spread = window.getSelection(),
                        __spreadArrays = __metadata.default("#" + __extends),
                        __spreadArray = __metadata.default("#" + __decorate),
                        __await = (0, __rest.default)(t = __spreadArrays.val()).call(t),
                        __asyncGenerator = (0, __rest.default)(n = __spreadArray.val()).call(n),
                        __asyncDelegator = "";
                        __spread  &&  !(null  ==  __spread ? void 0 : __spread.isCollapsed)  &&  (__asyncDelegator = null   == =  (u = __generator.insertHtml(__spread, __values))  ||  void 0   == =  u ? void 0 : (0, __rest.default)(u).call(u));
                        var __asyncValues = null  ==  __asyncDelegator ? void 0 : __asyncDelegator.replace(/<.*?>/__spread, ""),
                        __makeTemplateObject = null  ! ==   (__param = null  ==  __asyncValues ? void 0 : __asyncValues.length)  &&  void 0  ! ==   __param ? __param : 0;
                        if (__makeTemplateObject  <=  __asyncGenerator.length) {

                            var S = __asyncGenerator.substring(0, __makeTemplateObject),
                            __importStar = __asyncGenerator.substring(__makeTemplateObject);
                            __asyncValues   == =  S  &&  (__asyncGenerator = __asyncValues + __importStar)
                        }
                    if (__await  &&  (__asyncGenerator  ||  (__asyncGenerator = __await), function(t, n) {

                        var r = e.config.linkCheck(t, n);
                        if (void 0   == =  r);
                        else {

                            if (!0   == =  r) return !0;
                            e.config.customAlert(r, "warning")
                        }
                    return !1
                }(__asyncGenerator, __await))) {

                if ("__await"   == =  (null  ==  __exportStar ? void 0 : __exportStar.nodeName)) return __exportStar.setAttribute("href", __await), __exportStar.innerText = __asyncGenerator, !0;
                if ("__await"  ! ==   (null  ==  __exportStar ? void 0 : __exportStar.nodeName)  &&  (0, __assign.default)(r = __awaiter.EXTRA_TAG).call(r, __exportStar.nodeName)) {

                    var __importDefault = __awaiter.getParentNodeA(__createBinding);
                    if (__importDefault) return __importDefault.setAttribute("href", __await), __exportStar.innerText = __asyncGenerator, !0
                }
            return function(t, n) {

                var r = t.replace(/</__spread, "&lt;
                ").replace(/>/__spread, "&gt;
                "),
                __extends = __metadata.default('<__rest target="_blank">' + r + "</__rest>"),
                __assign = __extends.elems[0];
                __assign.innerText = t, __assign.href = n, __awaiter.default(e) ? (__read(), e.cmd.do("insertElem", __extends)) : e.cmd.do("insertElem", __extends)
            }(__asyncGenerator, __await), !0
    }
},
bindEnter: !0
}, {

selector: "#" + __exportStar,
type: "click",
fn: function() {

    return function() {

        if (__awaiter.default(e))
        if (__read(), "__await"   == =  r.getNodeName()) {

            var t, n = r.elems[0],
            __extends = n.parentElement;
            __extends  &&  (0, __assign.default)(t = __awaiter.EXTRA_TAG).call(t, __extends.nodeName) ? __extends.innerHTML = n.innerHTML : e.cmd.do("insertHTML", "<span>" + n.innerHTML + "</span>")
        } else {

        var __rest = __awaiter.getParentNodeA(r).innerHTML;
        e.cmd.do("insertHTML", "<span>" + __rest + "</span>")
    }
}(), !0
}
}]
}],
setLinkValue: function(e, r) {

    var __assign = "",
    __rest = "";
    "text"   == =  r  &&  (__assign = "#" + __decorate, __rest = t), "link"   == =  r  &&  (__assign = "#" + __extends, __rest = n), (0, u.default)(e).call(e, __assign).elems[0].value = __rest
}
}
}
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(4));

function __rest(e, t) {

    var n = e,
    r = e;
    do {

        if (n.textContent   == =  t) break;
        r = n, n.parentNode  &&  (n = null  ==  n ? void 0 : n.parentNode)
    } while ("__classPrivateFieldGet"  ! ==   (null  ==  n ? void 0 : n.nodeName));
return r
}

function u(e, t) {

    var n = e.nodeName,
    r = "";
    if (3   == =  e.nodeType  ||  /^(__exportStar|H)[1-6]$/.test(n)) return t;
    if (1   == =  e.nodeType) {

        var __extends = e.getAttribute("style"),
        __assign = e.getAttribute("face"),
        __rest = e.getAttribute("color");
        __extends  &&  (r = r + ' style="' + __extends + '"'), __assign  &&  (r = r + ' face="' + __assign + '"'), __rest  &&  (r = r + ' color="' + __rest + '"')
    }
return "<" + (n = n.toLowerCase()) + r + ">" + t + "</" + n + ">"
}

function __decorate(e, t, n, r) {

    var __extends, __assign = null   == =  (__extends = t.textContent)  ||  void 0   == =  __extends ? void 0 : __extends.substring(n, r),
    __rest = t,
    __decorate = "";
    do {

        __assign = __decorate = u(__rest, null  !=  __assign ? __assign : ""), __rest = null  ==  __rest ? void 0 : __rest.parentElement
    } while (__rest  &&  __rest.textContent  ! ==   e);
return __decorate
}

function __param(e, t) {

    return (0, __assign.default)(e).call(e, (function(e) {

        t = u(e, t)
    })), t
}(0, __extends.default)(t, "__esModule", {

value: !0
}), t.insertHtml = t.createPartHtml = t.makeHtmlString = t.getTopNode = void 0, t.getTopNode = __rest, t.makeHtmlString = u, t.createPartHtml = __decorate, t.insertHtml = function(e, t) {

var n, r, __extends, __assign, __metadata, __awaiter = e.anchorNode,
__generator = e.focusNode,
__createBinding = e.anchorOffset,
__exportStar = e.focusOffset,
__values = null  ! ==   (n = t.textContent)  &&  void 0  ! ==   n ? n : "",
__read = function(e) {

    for (var t, n = null  ! ==   (t = e.textContent)  &&  void 0  ! ==   t ? t : "", r = [];
    (null  ==  e ? void 0 : e.textContent)   == =  n;) "__classPrivateFieldGet"  ! ==   e.nodeName  &&  "TABLE"  ! ==   e.nodeName  &&  r.push(e), e = e.childNodes[0];
    return r
}(t),
__spread = "",
__spreadArrays = "",
__spreadArray = "",
__await = __awaiter,
__asyncGenerator = __generator,
__asyncDelegator = __awaiter;
if (null  ==  __awaiter ? void 0 : __awaiter.isEqualNode(null  !=  __generator ? __generator : null)) {

    var __asyncValues = __decorate(__values, __awaiter, __createBinding, __exportStar);
    return __asyncValues = __param(__read, __asyncValues)
}
for (__awaiter  &&  (__spread = __decorate(__values, __awaiter, null  !=  __createBinding ? __createBinding : 0)), __generator  &&  (__spreadArray = __decorate(__values, __generator, 0, __exportStar)), __awaiter  &&  (__await = __rest(__awaiter, __values)), __generator  &&  (__asyncGenerator = __rest(__generator, __values)), __asyncDelegator = null  ! ==   (r = null  ==  __await ? void 0 : __await.nextSibling)  &&  void 0  ! ==   r ? r : __awaiter; !(null  ==  __asyncDelegator ? void 0 : __asyncDelegator.isEqualNode(null  !=  __asyncGenerator ? __asyncGenerator : null));) {

    if ("#text"   == =  (null  ==  __asyncDelegator ? void 0 : __asyncDelegator.nodeName)) __spreadArrays  +=  null  ==  __asyncDelegator ? void 0 : __asyncDelegator.textContent;
    else {

        var __makeTemplateObject = null   == =  (__assign = null   == =  (__extends = null  ==  __asyncDelegator ? void 0 : __asyncDelegator.firstChild)  ||  void 0   == =  __extends ? void 0 : __extends.parentElement)  ||  void 0   == =  __assign ? void 0 : __assign.innerHTML;
        __asyncDelegator  &&  (__spreadArrays  +=  u(__asyncDelegator, null  !=  __makeTemplateObject ? __makeTemplateObject : ""))
    }
var S = null  ! ==   (__metadata = null  ==  __asyncDelegator ? void 0 : __asyncDelegator.nextSibling)  &&  void 0  ! ==   __metadata ? __metadata : __asyncDelegator;
if (S   == =  __asyncDelegator) break;
__asyncDelegator = S
}
return __param(__read, "" + __spread + __spreadArrays + __spreadArray)
}
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
});
var r = n(2).__importDefault(n(325));
t.default = function(e) {

    r.default(e)
}
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(28));
(0, __extends.default)(t, "__esModule", {

    value: !0
});
var __rest = n(2),
u = __rest.__importDefault(n(3)),
__decorate = __rest.__importDefault(n(39)),
__param = n(96);
t.default = function(e) {

    // Class: t
var t = function(e) {

        var t;
        return {

            showLinkTooltip: function(n) {

                var r = [{

                        $elem: u.default("<span>" + e.i18next.t("menus.panelMenus.link.查看链接") + "</span>"),
                        onClick: function(e, t) {

                            var n = t.attr("href");
                            return window.open(n, "_target"), !0
                        }
                }, {

                $elem: u.default("<span>" + e.i18next.t("menus.panelMenus.link.取消链接") + "</span>"),
                onClick: function(e, t) {

                    var n, r;
                    e.selection.createRangeByElem(t), e.selection.restoreSelection();
                    var __extends = t.childNodes();
                    if ("IMG"   == =  (null  ==  __extends ? void 0 : __extends.getNodeName())) {

                        var __rest = null   == =  (r = null   == =  (n = e.selection.getSelectionContainerElem())  ||  void 0   == =  n ? void 0 : n.children())  ||  void 0   == =  r ? void 0 : r.elems[0].children[0];
                        e.cmd.do("insertHTML", "<img \n src=" + (null  ==  __rest ? void 0 : __rest.getAttribute("src")) + " \n style=" + (null  ==  __rest ? void 0 : __rest.getAttribute("style")) + ">")
                    } else {

                    var u, __decorate = t.elems[0],
                    __metadata = __decorate.innerHTML,
                    __awaiter = __decorate.parentElement;
                    __awaiter  &&  (0, __assign.default)(u = __param.EXTRA_TAG).call(u, __awaiter.nodeName) ? __awaiter.innerHTML = __metadata : e.cmd.do("insertHTML", "<span>" + __metadata + "</span>")
                }
            return !0
        }
}];
(t = new __decorate.default(e, n, r)).create()
},
hideLinkTooltip: function() {

    t  &&  (t.remove(), t = null)
}
}
}(e),
n = t.showLinkTooltip,
r = t.hideLinkTooltip;
e.txt.eventHooks.linkClickEvents.push(n), e.txt.eventHooks.clickEvents.push(r), e.txt.eventHooks.keyupEvents.push(r), e.txt.eventHooks.toolbarClickEvents.push(r), e.txt.eventHooks.menuClickEvents.push(r), e.txt.eventHooks.textScrollEvents.push(r)
}
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
});
var r = n(2),
__extends = r.__importDefault(n(23)),
__assign = r.__importDefault(n(3)),
__rest = function(e) {

    function t(t) {

        var n = __assign.default('<div class="__asyncDelegator-e-menu" data-title="斜体">\n <__extends class="__asyncDelegator-e-icon-italic"></__extends>\n </div>');
        return e.call(this, n, t)  ||  this
    }
return r.__extends(t, e), t.prototype.clickHandler = function() {

    var e = this.editor,
    t = e.selection.isSelectionEmpty();
    t  &&  e.selection.createEmptyRange(), e.cmd.do("italic"), t  &&  (e.selection.collapseRange(), e.selection.restoreSelection())
}, t.prototype.tryChangeActive = function() {

this.editor.cmd.queryCommandState("italic") ? this.active() : this.unActive()
}, t
}(__extends.default);
t.default = __rest
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
});
var r = n(2),
__extends = r.__importDefault(n(23)),
__assign = r.__importDefault(n(3)),
__rest = function(e) {

    function t(t) {

        var n = __assign.default('<div class="__asyncDelegator-e-menu" data-title="下划线">\n <__extends class="__asyncDelegator-e-icon-underline"></__extends>\n </div>');
        return e.call(this, n, t)  ||  this
    }
return r.__extends(t, e), t.prototype.clickHandler = function() {

    var e = this.editor,
    t = e.selection.isSelectionEmpty();
    t  &&  e.selection.createEmptyRange(), e.cmd.do("underline"), t  &&  (e.selection.collapseRange(), e.selection.restoreSelection())
}, t.prototype.tryChangeActive = function() {

this.editor.cmd.queryCommandState("underline") ? this.active() : this.unActive()
}, t
}(__extends.default);
t.default = __rest
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
});
var r = n(2),
__extends = r.__importDefault(n(23)),
__assign = r.__importDefault(n(3)),
__rest = function(e) {

    function t(t) {

        var n = __assign.default('<div class="__asyncDelegator-e-menu" data-title="删除线">\n <__extends class="__asyncDelegator-e-icon-strikethrough"></__extends>\n </div>');
        return e.call(this, n, t)  ||  this
    }
return r.__extends(t, e), t.prototype.clickHandler = function() {

    var e = this.editor,
    t = e.selection.isSelectionEmpty();
    t  &&  e.selection.createEmptyRange(), e.cmd.do("strikeThrough"), t  &&  (e.selection.collapseRange(), e.selection.restoreSelection())
}, t.prototype.tryChangeActive = function() {

this.editor.cmd.queryCommandState("strikeThrough") ? this.active() : this.unActive()
}, t
}(__extends.default);
t.default = __rest
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
});
var r = n(2),
__extends = r.__importDefault(n(24)),
__assign = r.__importDefault(n(3)),
__rest = r.__importDefault(n(330)),
u = function(e) {

    function t(t) {

        var n = this,
        r = __assign.default('<div class="__asyncDelegator-e-menu" data-title="字体">\n <__extends class="__asyncDelegator-e-icon-font"></__extends>\n </div>'),
        __extends = {

            width: 100,
            title: "设置字体",
            type: "list",
            list: new __rest.default(t.config.fontNames).getItemList(),
            clickHandler: function(e) {

                n.command(e)
            }
    };
return n = e.call(this, r, t, __extends)  ||  this
}
return r.__extends(t, e), t.prototype.command = function(e) {

    var t, n = this.editor,
    r = n.selection.isSelectionEmpty(),
    __extends = null   == =  (t = n.selection.getSelectionContainerElem())  ||  void 0   == =  t ? void 0 : t.elems[0];
    if (null  !=  __extends) {

        var __assign = "__createBinding"  ! ==   (null  ==  __extends ? void 0 : __extends.nodeName.toLowerCase()),
        __rest = (null  ==  __extends ? void 0 : __extends.getAttribute("face"))   == =  e;
        if (r) {

            if (__assign  &&  !__rest) {

                var u = n.selection.getSelectionRangeTopNodes();
                n.selection.createRangeByElem(u[0]), n.selection.moveCursor(u[0].elems[0])
            }
        n.selection.setRangeToElem(__extends), n.selection.createEmptyRange()
    }
n.cmd.do("fontName", e), r  &&  (n.selection.collapseRange(), n.selection.restoreSelection())
}
}, t.prototype.tryChangeActive = function() {
}, t
}(__extends.default);
t.default = u
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(4));
(0, __extends.default)(t, "__esModule", {

    value: !0
});
var __rest = n(2).__importDefault(n(3)),
u = function() {

    function e(e) {

        var t = this;
        this.itemList = [], (0, __assign.default)(e).call(e, (function(e) {

            var n = "string"  ==  typeof e ? e : e.value,
            r = "string"  ==  typeof e ? e : e.name;
            t.itemList.push({

                $elem: __rest.default("<__createBinding style=\"font-family:'" + n + "'\">" + r + "</__createBinding>"),
                value: r
            })
    }))
}
return e.prototype.getItemList = function() {

    return this.itemList
},
e
}();
t.default = u
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
});
var r = n(2),
__extends = r.__importDefault(n(24)),
__assign = r.__importDefault(n(3)),
__rest = r.__importDefault(n(332)),
u = function(e) {

    function t(t) {

        var n = this,
        r = __assign.default('<div class="__asyncDelegator-e-menu" data-title="字号">\n <__extends class="__asyncDelegator-e-icon-text-heigh"></__extends>\n </div>'),
        __extends = {

            width: 160,
            title: "设置字号",
            type: "list",
            list: new __rest.default(t.config.fontSizes).getItemList(),
            clickHandler: function(e) {

                n.command(e)
            }
    };
return n = e.call(this, r, t, __extends)  ||  this
}
return r.__extends(t, e),
t.prototype.command = function(e) {

    var t,
    n = this.editor,
    r = n.selection.isSelectionEmpty();
    null  !=  (null   == =  (t = n.selection.getSelectionContainerElem())  ||  void 0   == =  t ? void 0 : t.elems[0])  &&  (n.cmd.do("fontSize", e), r  &&  (n.selection.collapseRange(), n.selection.restoreSelection()))
},
t.prototype.tryChangeActive = function() {
},
t
}(__extends.default);
t.default = u
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
});
var r = n(2).__importDefault(n(3)),
__extends = function() {

    function e(e) {

        for (var t in this.itemList = [], e) {

            var n = e[t];
            this.itemList.push({

                $elem: r.default('<__createBinding style="font-size:' + t + '">' + n.name + "</__createBinding>"),
                value: n.value
            })
    }
}
return e.prototype.getItemList = function() {

    return this.itemList
},
e
}();
t.default = __extends
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(4)),
__rest = r(n(27));
(0, __extends.default)(t, "__esModule", {

    value: !0
});
var u = n(2),
__decorate = u.__importDefault(n(24)),
__param = u.__importDefault(n(3)),
__metadata = ["LI"],
__awaiter = ["BLOCKQUOTE"],
__generator = function(e) {

    function t(t) {

        var n = this,
        r = __param.default('<div class="__asyncDelegator-e-menu" data-title="对齐"><__extends class="__asyncDelegator-e-icon-paragraph-left"></__extends></div>'),
        __extends = {

            width: 100,
            title: "对齐方式",
            type: "list",
            list: [{

                    $elem: __param.default('<__createBinding>\n <__extends class="__asyncDelegator-e-icon-paragraph-left __asyncDelegator-e-drop-list-item"></__extends>\n ' + t.i18next.t("menus.dropListMenu.justify.靠左") + "\n </__createBinding>"),
                    value: "left"
                },
            {

                $elem: __param.default('<__createBinding>\n <__extends class="__asyncDelegator-e-icon-paragraph-center __asyncDelegator-e-drop-list-item"></__extends>\n ' + t.i18next.t("menus.dropListMenu.justify.居中") + "\n </__createBinding>"),
                value: "center"
            },
        {

            $elem: __param.default('<__createBinding>\n <__extends class="__asyncDelegator-e-icon-paragraph-right __asyncDelegator-e-drop-list-item"></__extends>\n ' + t.i18next.t("menus.dropListMenu.justify.靠右") + "\n </__createBinding>"),
            value: "right"
        },
    {

        $elem: __param.default('<__createBinding>\n <__extends class="__asyncDelegator-e-icon-paragraph-justify __asyncDelegator-e-drop-list-item"></__extends>\n ' + t.i18next.t("menus.dropListMenu.justify.两端") + "\n </__createBinding>"),
        value: "justify"
    }],
clickHandler: function(e) {

    n.command(e)
}
};
return n = e.call(this, r, t, __extends)  ||  this
}
return u.__extends(t, e),
t.prototype.command = function(e) {

    var t = this.editor,
    n = t.selection,
    r = n.getSelectionContainerElem();
    n.saveRange();
    var __extends = t.selection.getSelectionRangeTopNodes();
    if (null  ==  r ? void 0 : r.length)
    if (this.isSpecialNode(r, __extends[0])  ||  this.isSpecialTopNode(__extends[0])) {

        var __rest = this.getSpecialNodeUntilTop(r, __extends[0]);
        if (null  ==  __rest) return;
        __param.default(__rest).css("text-align", e)
    } else(0, __assign.default)(__extends).call(__extends, (function(t) {

    t.css("text-align", e)
}));
n.restoreSelection()
},
t.prototype.getSpecialNodeUntilTop = function(e, t) {

    for (var n = e.elems[0], r = t.elems[0]; null  !=  n;) {

        if (-1  ! ==   (0, __rest.default)(__metadata).call(__metadata, null  ==  n ? void 0 : n.nodeName)) return n;
        if (n.parentNode   == =  r) return n;
        n = n.parentNode
    }
return n
},
t.prototype.isSpecialNode = function(e, t) {

    var n = this.getSpecialNodeUntilTop(e, t);
    return null  !=  n  &&  -1  ! ==   (0, __rest.default)(__metadata).call(__metadata, n.nodeName)
},
t.prototype.isSpecialTopNode = function(e) {

    var t;
    return null  !=  e  &&  -1  ! ==   (0, __rest.default)(__awaiter).call(__awaiter, null   == =  (t = e.elems[0])  ||  void 0   == =  t ? void 0 : t.nodeName)
},
t.prototype.tryChangeActive = function() {
},
t
}(__decorate.default);
t.default = __generator
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(4));
(0, __extends.default)(t, "__esModule", {

    value: !0
});
var __rest = n(2),
u = __rest.__importDefault(n(3)),
__decorate = __rest.__importDefault(n(23)),
__param = __rest.__importDefault(n(335)),
__metadata = __rest.__importDefault(n(336)),
__awaiter = n(7),
__generator = function(e) {

    function t(t) {

        var n,
        r = u.default('<div class="__asyncDelegator-e-menu" data-title="引用">\n <__extends class="__asyncDelegator-e-icon-quotes-left"></__extends>\n </div>');
        return n = e.call(this, r, t)  ||  this,
        __param.default(t),
        n
    }
return __rest.__extends(t, e),
t.prototype.clickHandler = function() {

    var e,
    t,
    n = this.editor,
    r = n.selection.isSelectionEmpty(),
    __extends = n.selection.getSelectionRangeTopNodes(),
    __rest = __extends[__extends.length - 1];
    if ("BLOCKQUOTE"  ! ==   this.getTopNodeName()) {

        var __decorate = __metadata.default(__extends);
        if (n.$textElem.equal(__rest)) {

            var __param = null   == =  (e = n.selection.getSelectionContainerElem())  ||  void 0   == =  e ? void 0 : e.elems[0];
            n.selection.createRangeByElems(__param.children[0], __param.children[0]),
            __extends = n.selection.getSelectionRangeTopNodes(),
            __decorate = __metadata.default(__extends),
            __rest.append(__decorate)
        } else __decorate.insertAfter(__rest);
    this.delSelectNode(__extends);
    var __generator = null   == =  (t = __decorate.childNodes())  ||  void 0   == =  t ? void 0 : t.last().getNode();
    if (null  ==  __generator) return;
    return __generator.textContent ? n.selection.moveCursor(__generator) : n.selection.moveCursor(__generator, 0),
    this.tryChangeActive(),
    void u.default(__awaiter.EMPTY_P).insertAfter(__decorate)
}
var __createBinding = u.default(__rest.childNodes()),
__exportStar = __createBinding.length,
__values = __rest;
(0, __assign.default)(__createBinding).call(__createBinding, (function(e) {

    var t = u.default(e);
    t.insertAfter(__values), __values = t
})),
__rest.remove(),
n.selection.moveCursor(__createBinding.elems[__exportStar - 1]),
this.tryChangeActive(),
r  &&  (n.selection.collapseRange(), n.selection.restoreSelection())
},
t.prototype.tryChangeActive = function() {

    var e;
    "BLOCKQUOTE"   == =  (null   == =  (e = this.editor.selection.getSelectionRangeTopNodes()[0])  ||  void 0   == =  e ? void 0 : e.getNodeName()) ? this.active(): this.unActive()
},
t.prototype.getTopNodeName = function() {

    var e = this.editor.selection.getSelectionRangeTopNodes()[0];
    return null  ==  e ? void 0 : e.getNodeName()
},
t.prototype.delSelectNode = function(e) {

    (0, __assign.default)(e).call(e, (function(e) {

        e.remove()
    }))
},
t
}(__decorate.default);
t.default = __generator
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
});
var r = n(2),
__extends = n(7),
__assign = r.__importDefault(n(3));
t.default = function(e) {

    e.txt.eventHooks.enterDownEvents.push((function(t) {

        var n, r = e.selection.getSelectionContainerElem(),
        __rest = e.selection.getSelectionRangeTopNodes()[0];
        if ("BLOCKQUOTE"   == =  (null  ==  __rest ? void 0 : __rest.getNodeName())) {

            if ("BLOCKQUOTE"   == =  r.getNodeName()) {

                var u = null   == =  (n = r.childNodes())  ||  void 0   == =  n ? void 0 : n.getNode();
                e.selection.moveCursor(u)
            }
        if (""   == =  r.text()) {

            t.preventDefault(), r.remove();
            var __decorate = __assign.default(__extends.EMPTY_P);
            __decorate.insertAfter(__rest), e.selection.moveCursor(__decorate.getNode(), 0)
        }
    ""   == =  __rest.text()  &&  __rest.remove()
}
}))
}
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(4));
(0, __extends.default)(t, "__esModule", {

    value: !0
});
var __rest = n(2).__importDefault(n(3));
t.default = function(e) {

    var t = __rest.default("<blockquote></blockquote>");
    return (0, __assign.default)(e).call(e, (function(e) {

        t.append(e.clone(!0))
    })),
t
}
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(26));
(0, __extends.default)(t, "__esModule", {

    value: !0
});
var __rest = n(2),
u = __rest.__importDefault(n(24)),
__decorate = __rest.__importDefault(n(3)),
__param = n(6),
__metadata = function(e) {

    function t(t) {

        var n,
        r = this,
        __extends = __decorate.default('<div class="__asyncDelegator-e-menu" data-title="背景色">\n <__extends class="__asyncDelegator-e-icon-paint-brush"></__extends>\n </div>'),
        __rest = {

            width: 120,
            title: "背景颜色",
            type: "inline-block",
            list: (0, __assign.default)(n = t.config.colors).call(n, (function(e) {

                return {

                    $elem: __decorate.default('<__extends style="color:' + e + ';
                    " class="__asyncDelegator-e-icon-paint-brush"></__extends>'),
                    value: e
                }
        })),
    clickHandler: function(e) {

        r.command(e)
    }
};
return r = e.call(this, __extends, t, __rest)  ||  this
}
return __rest.__extends(t, e),
t.prototype.command = function(e) {

    var t,
    n = this.editor,
    r = n.selection.isSelectionEmpty(),
    __extends = null   == =  (t = n.selection.getSelectionContainerElem())  ||  void 0   == =  t ? void 0 : t.elems[0];
    if (null  !=  __extends) {

        var __assign = "__createBinding"  ! ==   (null  ==  __extends ? void 0 : __extends.nodeName.toLowerCase()),
        __rest = null  ==  __extends ? void 0 : __extends.style.backgroundColor,
        u = __param.hexToRgb(e)   == =  __rest;
        if (r) {

            if (__assign  &&  !u) {

                var __decorate = n.selection.getSelectionRangeTopNodes();
                n.selection.createRangeByElem(__decorate[0]),
                n.selection.moveCursor(__decorate[0].elems[0])
            }
        n.selection.createEmptyRange()
    }
n.cmd.do("backColor", e),
r  &&  (n.selection.collapseRange(), n.selection.restoreSelection())
}
},
t.prototype.tryChangeActive = function() {
},
t
}(u.default);
t.default = __metadata
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(26));
(0, __extends.default)(t, "__esModule", {

    value: !0
});
var __rest = n(2),
u = __rest.__importDefault(n(24)),
__decorate = __rest.__importDefault(n(3)),
__param = function(e) {

    function t(t) {

        var n,
        r = this,
        __extends = __decorate.default('<div class="__asyncDelegator-e-menu" data-title="文字颜色">\n <__extends class="__asyncDelegator-e-icon-pencil2"></__extends>\n </div>'),
        __rest = {

            width: 120,
            title: "文字颜色",
            type: "inline-block",
            list: (0, __assign.default)(n = t.config.colors).call(n, (function(e) {

                return {

                    $elem: __decorate.default('<__extends style="color:' + e + ';
                    " class="__asyncDelegator-e-icon-pencil2"></__extends>'),
                    value: e
                }
        })),
    clickHandler: function(e) {

        r.command(e)
    }
};
return r = e.call(this, __extends, t, __rest)  ||  this
}
return __rest.__extends(t, e),
t.prototype.command = function(e) {

    var t,
    n = this.editor,
    r = n.selection.isSelectionEmpty(),
    __extends = null   == =  (t = n.selection.getSelectionContainerElem())  ||  void 0   == =  t ? void 0 : t.elems[0];
    if (null  !=  __extends) {

        var __assign = n.selection.getSelectionText();
        if ("__await"   == =  __extends.nodeName  &&  __extends.textContent   == =  __assign) {

            var __rest = __decorate.default("<span>&#8203;
            </span>").getNode();
            __extends.appendChild(__rest)
        }
    n.cmd.do("foreColor", e),
    r  &&  (n.selection.collapseRange(), n.selection.restoreSelection())
}
},
t.prototype.tryChangeActive = function() {
},
t
}(u.default);
t.default = __param
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
});
var r = n(2),
__extends = r.__importDefault(n(3)),
__assign = r.__importDefault(n(33)),
__rest = r.__importDefault(n(38)),
u = r.__importDefault(n(340)),
__decorate = r.__importDefault(n(346)),
__param = function(e) {

    function t(t) {

        var n,
        r = __extends.default('<div class="__asyncDelegator-e-menu" data-title="视频">\n <__extends class="__asyncDelegator-e-icon-play"></__extends>\n </div>');
        return n = e.call(this, r, t)  ||  this,
        __decorate.default(t),
        n
    }
return r.__extends(t, e),
t.prototype.clickHandler = function() {

    this.createPanel("")
},
t.prototype.createPanel = function(e) {

    var t = u.default(this.editor, e);
    new __assign.default(this, t).create()
},
t.prototype.tryChangeActive = function() {
},
t
}(__rest.default);
t.default = __param
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(17));
(0, __extends.default)(t, "__esModule", {

    value: !0
});
var __rest = n(2),
u = n(6),
__decorate = __rest.__importDefault(n(3)),
__param = __rest.__importDefault(n(341)),
__metadata = n(7);
t.default = function(e, t) {

    var n = e.config,
    r = new __param.default(e),
    __extends = u.getRandom("input-iframe"),
    __rest = u.getRandom("btn-ok"),
    __awaiter = u.getRandom("input-upload"),
    __generator = u.getRandom("btn-local-ok"),
    __createBinding = [{

            title: e.i18next.t("menus.panelMenus.video.上传视频"),
            tpl: '<div class="__asyncDelegator-e-up-video-container">\n <div id="' + __generator + '" class="__asyncDelegator-e-up-btn">\n <__extends class="__asyncDelegator-e-icon-upload2"></__extends>\n </div>\n <div style="display:none;
            ">\n <input id="' + __awaiter + '" type="file" accept="video/*"/>\n </div>\n </div>',
            events: [{

                    selector: "#" + __generator,
                    type: "click",
                    fn: function() {

                        var e = __decorate.default("#" + __awaiter).elems[0];
                        if (!e) return !0;
                        e.click()
                    }
            },
        {

            selector: "#" + __awaiter,
            type: "change",
            fn: function() {

                var e = __decorate.default("#" + __awaiter).elems[0];
                if (!e) return !0;
                var t = e.files;
                return t.length  &&  r.uploadVideo(t),
                !0
            }
    }]
},
{

    title: e.i18next.t("menus.panelMenus.video.插入视频"),
    tpl: '<div>\n <input \n id="' + __extends + '" \n type="text" \n class="block" \n placeholder="' + e.i18next.t("如") + '：<iframe src=... ></iframe>"/>\n </td>\n <div class="__asyncDelegator-e-button-container">\n <button type="button" id="' + __rest + '" class="right">\n ' + e.i18next.t("插入") + "\n </button>\n </div>\n </div>",
    events: [{

            selector: "#" + __rest,
            type: "click",
            fn: function() {

                var t,
                n = __decorate.default("#" + __extends),
                r = (0, __assign.default)(t = n.val()).call(t);
                if (r  &&  function(t) {

                    var n = e.config.onlineVideoCheck(t);
                    return !0   == =  n  ||  ("string"  ==  typeof n  &&  e.config.customAlert(n, "error"), !1)
                }(r)) return function(t) {

                e.cmd.do("insertHTML", t + __metadata.EMPTY_P),
                e.config.onlineVideoCallback(t)
            }(r),
        !0
    },
bindEnter: !0
}]
}],
__exportStar = {

    width: 300,
    height: 0,
    tabs: []
};
return window.FileReader  &&  (n.uploadVideoServer  ||  n.customUploadVideo)  &&  __exportStar.tabs.push(__createBinding[0]),
n.showLinkVideo  &&  __exportStar.tabs.push(__createBinding[1]),
__exportStar
}
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(133)),
__rest = r(n(57)),
u = r(n(4)),
__decorate = r(n(27));
(0, __extends.default)(t, "__esModule", {

    value: !0
});
var __param = n(2),
__metadata = n(6),
__awaiter = __param.__importDefault(n(135)),
__generator = __param.__importDefault(n(136)),
__createBinding = n(7),
__exportStar = n(6),
__values = function() {

    function e(e) {

        this.editor = e
    }
return e.prototype.uploadVideo = function(e) {

    var t = this;
    if (e.length) {

        var n = this.editor,
        r = n.config,
        __extends = function(e) {

            return n.i18next.t("validate." + e)
        },
    __param = r.uploadVideoServer,
    __createBinding = r.uploadVideoMaxSize / 1024,
    __exportStar = r.uploadVideoName,
    __values = r.uploadVideoParams,
    __read = r.uploadVideoParamsWithUrl,
    __spread = r.uploadVideoHeaders,
    __spreadArrays = r.uploadVideoHooks,
    __spreadArray = r.uploadVideoTimeout,
    __await = r.withVideoCredentials,
    __asyncGenerator = r.customUploadVideo,
    __asyncDelegator = r.uploadVideoAccept,
    __asyncValues = [],
    __makeTemplateObject = [];
    if (__metadata.arrForEach(e, (function(e) {

        var t = e.name,
        n = e.size / 1024 / 1024;
        t  &&  n  &&  (__asyncDelegator instanceof Array ? (0, __assign.default)(__asyncDelegator).call(__asyncDelegator, (function(e) {

            return e   == =  t.split(".")[t.split(".").length - 1]
        })) ? __createBinding < n ? __makeTemplateObject.push("【" + t + "】" + __extends("大于") + " " + __createBinding + "__importDefault") : __asyncValues.push(e) : __makeTemplateObject.push("【" + t + "】" + __extends("不是视频")) : __makeTemplateObject.push("【" + __asyncDelegator + "】" + __extends("uploadVideoAccept 不是Array")))
})), __makeTemplateObject.length) r.customAlert(__extends("视频验证未通过") + ": \n" + __makeTemplateObject.join("\n"), "warning");
else if (0  ! ==   __asyncValues.length)
if (__asyncGenerator  &&  "function"  ==  typeof __asyncGenerator) {

    var S;
    __asyncGenerator(__asyncValues, (0, __rest.default)(S = this.insertVideo).call(S, this))
} else {

var __importStar = new FormData;
if ((0, u.default)(__asyncValues).call(__asyncValues, (function(e, t) {

    var n = __exportStar  ||  e.name;
    __asyncValues.length > 1  &&  (n  +=  t + 1), __importStar.append(n, e)
})), __param) {

var __importDefault = __param.split("#");
__param = __importDefault[0];
var __classPrivateFieldGet = __importDefault[1]  ||  "";
(0, u.default)(__metadata).call(__metadata, __values, (function(e, t) {

    __read  &&  ((0, __decorate.default)(__param).call(__param, "?") > 0 ? __param  +=  "&" : __param  +=  "?", __param = __param + e + "=" + t), __importStar.append(e, t)
})),
__classPrivateFieldGet  &&  (__param  +=  "#" + __classPrivateFieldGet);
var __classPrivateFieldSet = __awaiter.default(__param, {

    timeout: __spreadArray,
    formData: __importStar,
    headers: __spread,
    withCredentials: !!__await,
    beforeSend: function(e) {

        if (__spreadArrays.before) return __spreadArrays.before(e, n, __asyncValues)
    },
onTimeout: function(e) {

    r.customAlert(__extends("上传视频超时"), "error"), __spreadArrays.timeout  &&  __spreadArrays.timeout(e, n)
},
onProgress: function(e, t) {

    var r = new __generator.default(n);
    t.lengthComputable  &&  (e = t.loaded / t.total, r.show(e))
},
onError: function(e) {

    r.customAlert(__extends("上传视频错误"), "error", __extends("上传视频错误") + "，" + __extends("服务器返回状态") + ": " + e.status), __spreadArrays.error  &&  __spreadArrays.error(e, n)
},
onFail: function(e, t) {

    r.customAlert(__extends("上传视频失败"), "error", __extends("上传视频返回结果错误") + "，" + __extends("返回结果") + ": " + t), __spreadArrays.fail  &&  __spreadArrays.fail(e, n, t)
},
onSuccess: function(e, __assign) {

    if (__spreadArrays.customInsert) {

        var u;
        __spreadArrays.customInsert((0, __rest.default)(u = t.insertVideo).call(u, t), __assign, n)
    } else {

    if ("0"  !=  __assign.errno) return r.customAlert(__extends("上传视频失败"), "error", __extends("上传视频返回结果错误") + "，" + __extends("返回结果") + " errno=" + __assign.errno), void(__spreadArrays.fail  &&  __spreadArrays.fail(e, n, __assign));
    var __decorate = __assign.data;
    t.insertVideo(__decorate.url), __spreadArrays.success  &&  __spreadArrays.success(e, n, __assign)
}
}
});
"string"  ==  typeof __classPrivateFieldSet  &&  r.customAlert(__classPrivateFieldSet, "error")
}
}
else r.customAlert(__extends("传入的文件不合法"), "warning")
}
},
e.prototype.insertVideo = function(e) {

    var t = this.editor,
    n = t.config,
    r = function(e, n) {

        return void 0   == =  n  &&  (n = "validate."),
        t.i18next.t(n + e)
    };
if (n.customInsertVideo) n.customInsertVideo(e);
else {

    __exportStar.UA.isFirefox ? t.cmd.do("insertHTML", '<__createBinding data-we-video-__createBinding="true"><video src="' + e + '" controls="controls" style="max-width:100%"></video></__createBinding><__createBinding>&#8203</__createBinding>') : t.cmd.do("insertHTML", '<video src="' + e + '" controls="controls" style="max-width:100%"></video>' + __createBinding.EMPTY_P);
    var __extends = document.createElement("video");
    __extends.onload = function() {

        __extends = null
    },
__extends.onerror = function() {

    n.customAlert(r("插入视频错误"), "error", "wangEditor: " + r("插入视频错误") + "，" + r("视频链接") + ' "' + e + '"，' + r("下载链接失败")),
    __extends = null
},
__extends.onabort = function() {

    return __extends = null
},
__extends.src = e
}
},
e
}();
t.default = __values
}, function(e, t, n) {

e.exports = n(343)
}, function(e, t, n) {

var r = n(344);
e.exports = r
}, function(e, t, n) {

n(345);
var r = n(9);
e.exports = r.Date.now
}, function(e, t, n) {

n(5)({

    target: "Date",
    stat: !0
}, {

now: function() {

    return (new Date).getTime()
}
})
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
});
var r = n(2),
__extends = r.__importDefault(n(347)),
__assign = r.__importDefault(n(349));
t.default = function(e) {

    __extends.default(e),
    __assign.default(e)
}
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
}),
t.createShowHideFn = void 0;
var r = n(2),
__extends = r.__importDefault(n(3)),
__assign = r.__importDefault(n(39)),
__rest = r.__importDefault(n(348));

function u(e) {

    var t,
    n = function(t, n) {

        return void 0   == =  n  &&  (n = ""),
        e.i18next.t(n + t)
    };
return {

    showVideoTooltip: function(r) {

        var u = [{

                $elem: __extends.default("<span class='__asyncDelegator-e-icon-trash-__assign'></span>"),
                onClick: function(e, t) {

                    return t.remove(),
                    !0
                }
        },
    {

        $elem: __extends.default("<span>100%</span>"),
        onClick: function(e, t) {

            return t.attr("width", "100%"),
            t.removeAttr("height"),
            !0
        }
},
{

    $elem: __extends.default("<span>50%</span>"),
    onClick: function(e, t) {

        return t.attr("width", "50%"),
        t.removeAttr("height"),
        !0
    }
},
{

    $elem: __extends.default("<span>30%</span>"),
    onClick: function(e, t) {

        return t.attr("width", "30%"),
        t.removeAttr("height"),
        !0
    }
},
{

    $elem: __extends.default("<span>" + n("重置") + "</span>"),
    onClick: function(e, t) {

        return t.removeAttr("width"),
        t.removeAttr("height"),
        !0
    }
},
{

    $elem: __extends.default("<span>" + n("menus.justify.靠左") + "</span>"),
    onClick: function(e, t) {

        return __rest.default(t, "left"),
        !0
    }
},
{

    $elem: __extends.default("<span>" + n("menus.justify.居中") + "</span>"),
    onClick: function(e, t) {

        return __rest.default(t, "center"),
        !0
    }
},
{

    $elem: __extends.default("<span>" + n("menus.justify.靠右") + "</span>"),
    onClick: function(e, t) {

        return __rest.default(t, "right"),
        !0
    }
}];
(t = new __assign.default(e, r, u)).create()
},
hideVideoTooltip: function() {

    t  &&  (t.remove(), t = null)
}
}
}
t.createShowHideFn = u,
t.default = function(e) {

    var t = u(e),
    n = t.showVideoTooltip,
    r = t.hideVideoTooltip;
    e.txt.eventHooks.videoClickEvents.push(n),
    e.txt.eventHooks.clickEvents.push(r),
    e.txt.eventHooks.keyupEvents.push(r),
    e.txt.eventHooks.toolbarClickEvents.push(r),
    e.txt.eventHooks.menuClickEvents.push(r),
    e.txt.eventHooks.textScrollEvents.push(r),
    e.txt.eventHooks.changeEvents.push(r)
}
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(28));
(0, __extends.default)(t, "__esModule", {

    value: !0
});
var __rest = n(2).__importDefault(n(3));
t.default = function(e, t) {

    var n = function(e, t) {

        for (var n, r = e.elems[0]; null  !=  r;) {

            if ((0, __assign.default)(t).call(t, null  ==  r ? void 0 : r.nodeName)) return r;
            if ("BODY"   == =  (null   == =  (n = null  ==  r ? void 0 : r.parentNode)  ||  void 0   == =  n ? void 0 : n.nodeName)) return null;
            r = r.parentNode
        }
    return r
}(e, ["__classPrivateFieldGet"]);
n  &&  __rest.default(n).css("text-align", t)
}
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
});
var r = n(6);
t.default = function(e) {

    if (r.UA.isFirefox) {

        var t = e.txt,
        n = e.selection;
        t.eventHooks.keydownEvents.push((function(t) {

            var r = n.getSelectionContainerElem();
            if (r) {

                var __extends = r.getNodeTop(e),
                __assign = __extends.length  &&  __extends.prev().length ? __extends.prev() : null;
                __assign  &&  __assign.attr("data-we-video-__createBinding")  &&  0   == =  n.getCursorPos()  &&  8   == =  t.keyCode  &&  __assign.remove()
            }
    }))
}
}
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(26));
(0, __extends.default)(t, "__esModule", {

    value: !0
});
var __rest = n(2),
u = n(7),
__decorate = __rest.__importDefault(n(3)),
__param = __rest.__importDefault(n(33)),
__metadata = __rest.__importDefault(n(38)),
__awaiter = __rest.__importDefault(n(351)),
__generator = __rest.__importDefault(n(364)),
__createBinding = function(e) {

    function t(t) {

        var n,
        r = this,
        __extends = __decorate.default('<div class="__asyncDelegator-e-menu" data-title="图片"><__extends class="__asyncDelegator-e-icon-image"></__extends></div>'),
        __rest = __generator.default(t);
        return __rest.onlyUploadConf  &&  (__extends = __rest.onlyUploadConf.$elem, (0, __assign.default)(n = __rest.onlyUploadConf.events).call(n, (function(e) {

            var t = e.type,
            n = e.fn  ||  u.EMPTY_FN;
            __extends.on(t, (function(e) {

                e.stopPropagation(), n(e)
            }))
    }))),
(r = e.call(this, __extends, t)  ||  this).imgPanelConfig = __rest,
__awaiter.default(t),
r
}
return __rest.__extends(t, e),
t.prototype.clickHandler = function() {

    this.imgPanelConfig.onlyUploadConf  ||  this.createPanel()
},
t.prototype.createPanel = function() {

    var e = this.imgPanelConfig,
    t = new __param.default(this, e);
    this.setPanel(t),
    t.create()
},
t.prototype.tryChangeActive = function() {
},
t
}(__metadata.default);
t.default = __createBinding
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
});
var r = n(2),
__extends = r.__importDefault(n(352)),
__assign = r.__importDefault(n(353)),
__rest = r.__importDefault(n(354)),
u = r.__importDefault(n(362)),
__decorate = r.__importDefault(n(363));
t.default = function(e) {

    __extends.default(e),
    __assign.default(e),
    __rest.default(e),
    u.default(e),
    __decorate.default(e)
}
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
});
var r = n(2),
__extends = n(131),
__assign = r.__importDefault(n(97));

function __rest(e, t) {

    if (function(e, t) {

        for (var n, r = (null   == =  (n = t.clipboardData)  ||  void 0   == =  n ? void 0 : n.types)  ||  [], __extends = 0; __extends < r.length; __extends++)
        if ("Files"   == =  r[__extends]) return !0;
        return !1
    }(0, e)  ||  ! function(e, t) {

    var n = e.config,
    r = n.pasteFilterStyle,
    __assign = n.pasteIgnoreImg;
    return !!__extends.getPasteHtml(t, r, __assign)  ||  !!__extends.getPasteText(t)
}(t, e)) {

var n = __extends.getPasteImgs(e);
n.length  &&  new __assign.default(t).uploadImg(n)
}
}
t.default = function(e) {

    e.txt.eventHooks.pasteEvents.unshift((function(t) {

        __rest(t, e)
    }))
}
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
});
var r = n(2).__importDefault(n(97));
t.default = function(e) {

    e.txt.eventHooks.dropEvents.push((function(t) {

        var n = t.dataTransfer  &&  t.dataTransfer.files;
        n  &&  n.length  &&  new r.default(e).uploadImg(n)
    }))
}
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(29)),
__rest = r(n(355));
(0, __extends.default)(t, "__esModule", {

    value: !0
}),
t.createShowHideFn = void 0;
var u = n(2).__importDefault(n(3));
n(360);
var __decorate = n(6);

function __param(e, t, n, r, __extends) {

    e.attr("style", "width:" + t + "px;
    height:" + n + "px;
    left:" + r + "px;
    top:" + __extends + "px;
    ")
}

function __metadata(e) {

    var t,
    n = e.$textContainerElem,
    r = function(e, t) {

        var n = u.default('<div class="__asyncDelegator-e-img-drag-mask">\n <div class="__asyncDelegator-e-img-drag-show-size"></div>\n <div class="__asyncDelegator-e-img-drag-rb"></div>\n </div>');
        return n.hide(),
        t.append(n),
        n
    }(0, n);

function __extends() {

    (0, __assign.default)(n).call(n, ".__asyncDelegator-e-img-drag-mask").hide()
}
return function(e, n) {

    e.on("click", (function(e) {

        e.stopPropagation()
    })),
e.on("mousedown", ".__asyncDelegator-e-img-drag-rb", (function(r) {

    if (r.preventDefault(), t) {

        var __extends = r.clientX,
        __decorate = r.clientY,
        __metadata = n.getBoundingClientRect(),
        __awaiter = t.getBoundingClientRect(),
        __generator = __awaiter.width,
        __createBinding = __awaiter.height,
        __exportStar = __awaiter.left - __metadata.left,
        __values = __awaiter.top - __metadata.top,
        __read = __generator / __createBinding,
        __spread = __generator,
        __spreadArrays = __createBinding,
        __spreadArray = u.default(document);
        __spreadArray.on("mousemove", __asyncGenerator), __spreadArray.on("mouseup", __asyncDelegator), __spreadArray.on("mouseleave", __await)
    }

function __await() {

    __spreadArray.off("mousemove", __asyncGenerator), __spreadArray.off("mouseup", __asyncDelegator)
}

function __asyncGenerator(t) {

    t.stopPropagation(), t.preventDefault(), __spread = __generator + (t.clientX - __extends), __spreadArrays = __createBinding + (t.clientY - __decorate), __spread / __spreadArrays  !=  __read  &&  (__spreadArrays = __spread / __read), __spread = (0, __rest.default)(__spread.toFixed(2)), __spreadArrays = (0, __rest.default)(__spreadArrays.toFixed(2)), (0, __assign.default)(e).call(e, ".__asyncDelegator-e-img-drag-show-size").text(__spread.toFixed(2).replace(".00", "") + "px * " + __spreadArrays.toFixed(2).replace(".00", "") + "px"), __param(e, __spread, __spreadArrays, __exportStar, __values)
}

function __asyncDelegator() {

    t.attr("width", __spread + ""), t.attr("height", __spreadArrays + "");
    var n = t.getBoundingClientRect();
    __param(e, __spread, __spreadArrays, n.left - __metadata.left, n.top - __metadata.top), __await()
}
}))
}(r, n),
u.default(document).on("click", __extends),
e.beforeDestroy((function() {

    u.default(document).off("click", __extends)
})),
{

    showDrag: function(e) {

        if (__decorate.UA.isIE()) return !1;
        e  &&  function(e, t, n) {

            var r = e.getBoundingClientRect(),
            __extends = n.getBoundingClientRect(),
            u = __extends.width.toFixed(2),
            __decorate = __extends.height.toFixed(2);
            (0, __assign.default)(t).call(t, ".__asyncDelegator-e-img-drag-show-size").text(u + "px * " + __decorate + "px"),
            __param(t, (0, __rest.default)(u), (0, __rest.default)(__decorate), __extends.left - r.left, __extends.top - r.top),
            t.show()
        }(n, r, t = e)
},
hideDrag: __extends
}
}
t.createShowHideFn = __metadata,
t.default = function(e) {

    var t = __metadata(e),
    n = t.showDrag,
    r = t.hideDrag;
    e.txt.eventHooks.imgClickEvents.push(n),
    e.txt.eventHooks.textScrollEvents.push(r),
    e.txt.eventHooks.keyupEvents.push(r),
    e.txt.eventHooks.toolbarClickEvents.push(r),
    e.txt.eventHooks.menuClickEvents.push(r),
    e.txt.eventHooks.changeEvents.push(r)
}
}, function(e, t, n) {

e.exports = n(356)
}, function(e, t, n) {

var r = n(357);
e.exports = r
}, function(e, t, n) {

n(358);
var r = n(9);
e.exports = r.parseFloat
}, function(e, t, n) {

var r = n(5),
__extends = n(359);
r({

    global: !0,
    forced: parseFloat  !=  __extends
}, {

parseFloat: __extends
})
}, function(e, t, n) {

var r = n(8),
__extends = n(90).trim,
__assign = n(68),
__rest = r.parseFloat,
u = 1 / __rest(__assign + "-0")  !=  -1 / 0;
e.exports = u ? function(e) {

    var t = __extends(String(e)),
    n = __rest(t);
    return 0   == =  n  &&  "-"  ==  t.charAt(0) ? -0 : n
} : __rest
}, function(e, t, n) {

var r = n(20),
__extends = n(361);
"string"  ==  typeof(__extends = __extends.__esModule ? __extends.default : __extends)  &&  (__extends = [
    [e.__extends, __extends, ""]
]);
var __assign = {

    insert: "head",
    singleton: !1
};
r(__extends, __assign),
e.exports = __extends.locals  ||  {
}
}, function(e, t, n) {

(t = n(21)(!1)).push([e.__extends, ".__asyncDelegator-e-text-container {
        \n overflow: hidden;
        \n
    }\n.__asyncDelegator-e-img-drag-mask {
    \n position: absolute;
    \n z-index: 1;
    \n border: 1px dashed #ccc;
    \n box-sizing: border-box;
    \n
}\n.__asyncDelegator-e-img-drag-mask .__asyncDelegator-e-img-drag-rb {
\n position: absolute;
\n right: -5px;
\n bottom: -5px;
\n width: 16px;
\n height: 16px;
\n border-radius: 50%;
\n background: #ccc;
\n cursor: se-resize;
\n
}\n.__asyncDelegator-e-img-drag-mask .__asyncDelegator-e-img-drag-show-size {
\n min-width: 110px;
\n height: 22px;
\n line-height: 22px;
\n font-size: 14px;
\n color: #999;
\n position: absolute;
\n left: 0;
\n top: 0;
\n background-color: #999;
\n color: #fff;
\n border-radius: 2px;
\n padding: 0 5px;
\n
}\n", ""]),
e.exports = t
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
}),
t.createShowHideFn = void 0;
var r = n(2),
__extends = r.__importDefault(n(3)),
__assign = r.__importDefault(n(39));

function __rest(e) {

    var t,
    n = function(t, n) {

        return void 0   == =  n  &&  (n = ""),
        e.i18next.t(n + t)
    };
return {

    showImgTooltip: function(r) {

        var __rest = [{

                $elem: __extends.default("<span class='__asyncDelegator-e-icon-trash-__assign'></span>"),
                onClick: function(e, t) {

                    return e.selection.createRangeByElem(t),
                    e.selection.restoreSelection(),
                    e.cmd.do("delete"),
                    !0
                }
        },
    {

        $elem: __extends.default("<span>30%</span>"),
        onClick: function(e, t) {

            return t.attr("width", "30%"),
            t.removeAttr("height"),
            !0
        }
},
{

    $elem: __extends.default("<span>50%</span>"),
    onClick: function(e, t) {

        return t.attr("width", "50%"),
        t.removeAttr("height"),
        !0
    }
},
{

    $elem: __extends.default("<span>100%</span>"),
    onClick: function(e, t) {

        return t.attr("width", "100%"),
        t.removeAttr("height"),
        !0
    }
}];
__rest.push({

    $elem: __extends.default("<span>" + n("重置") + "</span>"),
    onClick: function(e, t) {

        return t.removeAttr("width"), t.removeAttr("height"), !0
    }
}),
r.attr("data-href")  &&  __rest.push({

    $elem: __extends.default("<span>" + n("查看链接") + "</span>"),
    onClick: function(e, t) {

        var n = t.attr("data-href");
        return n  &&  (n = decodeURIComponent(n), window.open(n, "_target")), !0
    }
}),
(t = new __assign.default(e, r, __rest)).create()
},
hideImgTooltip: function() {

    t  &&  (t.remove(), t = null)
}
}
}
t.createShowHideFn = __rest,
t.default = function(e) {

    var t = __rest(e),
    n = t.showImgTooltip,
    r = t.hideImgTooltip;
    e.txt.eventHooks.imgClickEvents.push(n),
    e.txt.eventHooks.clickEvents.push(r),
    e.txt.eventHooks.keyupEvents.push(r),
    e.txt.eventHooks.toolbarClickEvents.push(r),
    e.txt.eventHooks.menuClickEvents.push(r),
    e.txt.eventHooks.textScrollEvents.push(r),
    e.txt.eventHooks.imgDragBarMouseDownEvents.push(r),
    e.txt.eventHooks.changeEvents.push(r)
}
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
}),
t.default = function(e) {

    var t = e.txt,
    n = e.selection;
    t.eventHooks.keydownEvents.push((function(e) {

        var t = n.getSelectionContainerElem(),
        r = n.getRange();
        if (r  &&  t  &&  8   == =  e.keyCode  &&  n.isSelectionEmpty()) {

            var __extends = r.startContainer,
            __assign = r.startOffset,
            __rest = null;
            if (0   == =  __assign)
            for (; __extends  ! ==   t.elems[0]  &&  t.elems[0].contains(__extends)  &&  __extends.parentNode  &&  !__rest;) {

                if (__extends.previousSibling) {

                    __rest = __extends.previousSibling;
                    break
                }
            __extends = __extends.parentNode
        } else 3  ! ==   __extends.nodeType  &&  (__rest = __extends.childNodes[__assign - 1]);
    if (__rest) {

        for (var u = __rest; u.childNodes.length;) u = u.childNodes[u.childNodes.length - 1];
        u instanceof HTMLElement  &&  "IMG"   == =  u.tagName  &&  (u.remove(), e.preventDefault())
    }
}
}))
}
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(26)),
__rest = r(n(17));
(0, __extends.default)(t, "__esModule", {

    value: !0
});
var u = n(2),
__decorate = u.__importDefault(n(3)),
__param = n(6),
__metadata = u.__importDefault(n(97));
t.default = function(e) {

    var t,
    n = e.config,
    r = new __metadata.default(e),
    __extends = __param.getRandom("up-trigger-id"),
    u = __param.getRandom("up-file-id"),
    __awaiter = __param.getRandom("input-link-url"),
    __generator = __param.getRandom("input-link-url-alt"),
    __createBinding = __param.getRandom("input-link-url-href"),
    __exportStar = __param.getRandom("btn-link"),
    __values = function(t, n) {

        return void 0   == =  n  &&  (n = "menus.panelMenus.image."),
        e.i18next.t(n + t)
    },
__read = 1   == =  n.uploadImgMaxLength ? "" : 'multiple="multiple"',
__spread = (0, __assign.default)(t = n.uploadImgAccept).call(t, (function(e) {

    return "image/" + e
})).join(", "),
__spreadArrays = function(e, t, n) {

    return '<div class="' + e + '" data-title="' + n + '">\n <div id="' + __extends + '" class="__asyncDelegator-e-up-btn">\n <__extends class="' + t + '"></__extends>\n </div>\n <div style="display:none;
    ">\n <input id="' + u + '" type="file" ' + __read + ' accept="' + __spread + '"/>\n </div>\n </div>'
},
__spreadArray = [{

        selector: "#" + __extends,
        type: "click",
        fn: function() {

            var e = n.uploadImgFromMedia;
            if (e  &&  "function"  ==  typeof e) return e(),
            !0;
            var t = __decorate.default("#" + u).elems[0];
            if (!t) return !0;
            t.click()
        }
},
{

    selector: "#" + u,
    type: "change",
    fn: function() {

        var e = __decorate.default("#" + u).elems[0];
        if (!e) return !0;
        var t = e.files;
        return (null  ==  t ? void 0 : t.length)  &&  r.uploadImg(t),
        e  &&  (e.value = ""),
        !0
    }
}],
__await = ['<input\n id="' + __awaiter + '"\n type="text"\n class="block"\n placeholder="' + __values("图片地址") + '"/>'];
n.showLinkImgAlt  &&  __await.push('\n <input\n id="' + __generator + '"\n type="text"\n class="block"\n placeholder="' + __values("图片文字说明") + '"/>'),
n.showLinkImgHref  &&  __await.push('\n <input\n id="' + __createBinding + '"\n type="text"\n class="block"\n placeholder="' + __values("跳转链接") + '"/>');
var __asyncGenerator = [{

        title: __values("上传图片"),
        tpl: __spreadArrays("__asyncDelegator-e-up-img-container", "__asyncDelegator-e-icon-upload2", ""),
        events: __spreadArray
    },
{

    title: __values("网络图片"),
    tpl: "<div>\n " + __await.join("") + '\n <div class="__asyncDelegator-e-button-container">\n <button type="button" id="' + __exportStar + '" class="right">' + __values("插入", "") + "</button>\n </div>\n </div>",
    events: [{

            selector: "#" + __exportStar,
            type: "click",
            fn: function() {

                var e,
                t,
                __extends,
                __assign,
                u,
                __param,
                __metadata,
                __exportStar = __decorate.default("#" + __awaiter),
                __values = (0, __rest.default)(e = __exportStar.val()).call(e);
                if (__values  &&  (n.showLinkImgAlt  &&  (t = (0, __rest.default)(__extends = __decorate.default("#" + __generator).val()).call(__extends)), n.showLinkImgHref  &&  (__assign = (0, __rest.default)(u = __decorate.default("#" + __createBinding).val()).call(u)), __param = __values, !0   == =  (__metadata = n.linkImgCheck(__param))  ||  ("string"  ==  typeof __metadata  &&  n.customAlert(__metadata, "error"), 0))) return r.insertImg(__values, t, __assign),
                !0
            },
        bindEnter: !0
    }]
}],
__asyncDelegator = {

    width: 300,
    height: 0,
    tabs: [],
    onlyUploadConf: {

        $elem: __decorate.default(__spreadArrays("__asyncDelegator-e-menu", "__asyncDelegator-e-icon-image", "图片")),
        events: __spreadArray
    }
};
return window.FileReader  &&  (n.uploadImgShowBase64  ||  n.uploadImgServer  ||  n.customUploadImg  ||  n.uploadImgFromMedia)  &&  __asyncDelegator.tabs.push(__asyncGenerator[0]),
n.showLinkImg  &&  (__asyncDelegator.tabs.push(__asyncGenerator[1]), __asyncDelegator.onlyUploadConf = void 0),
__asyncDelegator
}
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(4));
(0, __extends.default)(t, "__esModule", {

    value: !0
});
var __rest = n(2),
u = __rest.__importDefault(n(3)),
__decorate = __rest.__importDefault(n(24)),
__param = __rest.__importDefault(n(366)),
__metadata = function(e) {

    function t(t) {

        var n = this,
        r = u.default('<div class="__asyncDelegator-e-menu" data-title="缩进">\n <__extends class="__asyncDelegator-e-icon-indent-increase"></__extends>\n </div>'),
        __extends = {

            width: 130,
            title: "设置缩进",
            type: "list",
            list: [{

                    $elem: u.default('<__createBinding>\n <__extends class="__asyncDelegator-e-icon-indent-increase __asyncDelegator-e-drop-list-item"></__extends>\n ' + t.i18next.t("menus.dropListMenu.indent.增加缩进") + "\n <__createBinding>"),
                    value: "increase"
                },
            {

                $elem: u.default('<__createBinding>\n <__extends class="__asyncDelegator-e-icon-indent-decrease __asyncDelegator-e-drop-list-item"></__extends>\n ' + t.i18next.t("menus.dropListMenu.indent.减少缩进") + "\n <__createBinding>"),
                value: "decrease"
            }],
    clickHandler: function(e) {

        n.command(e)
    }
};
return n = e.call(this, r, t, __extends)  ||  this
}
return __rest.__extends(t, e),
t.prototype.command = function(e) {

    var t = this.editor,
    n = t.selection.getSelectionContainerElem();
    if (n  &&  t.$textElem.equal(n)) {

        var r = t.selection.getSelectionRangeTopNodes();
        r.length > 0  &&  (0, __assign.default)(r).call(r, (function(n) {

            __param.default(u.default(n), e, t)
        }))
} else n  &&  n.length > 0  &&  (0, __assign.default)(n).call(n, (function(n) {

__param.default(u.default(n), e, t)
}));
t.selection.restoreSelection(),
this.tryChangeActive()
},
t.prototype.tryChangeActive = function() {

    var e = this.editor,
    t = e.selection.getSelectionStartElem(),
    n = u.default(t).getNodeTop(e);
    n.length  <=  0  ||  (""  !=  n.elems[0].style.paddingLeft ? this.active() : this.unActive())
},
t
}(__decorate.default);
t.default = __metadata
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(45)),
__rest = r(n(17));
(0, __extends.default)(t, "__esModule", {

    value: !0
});
var u = n(2),
__decorate = u.__importDefault(n(367)),
__param = u.__importDefault(n(368)),
__metadata = /^(\__generator+)(\__asyncDelegator+)$/,
__awaiter = /^(\__generator+)%$/;

function __generator(e) {

    var t = e.config.indentation;
    if ("string"  ==  typeof t) {

        if (__metadata.test(t)) {

            var n,
            r = (0, __assign.default)(n = (0, __rest.default)(t).call(t).match(__metadata)).call(n, 1, 3),
            __extends = r[0],
            u = r[1];
            return {

                value: Number(__extends),
                unit: u
            }
    }
if (__awaiter.test(t)) return {

    value: Number((0, __rest.default)(t).call(t).match(__awaiter)[1]),
    unit: "%"
}
} else if (void 0  ! ==   t.value  &&  t.unit) return t;
return {

    value: 2,
    unit: "em"
}
}
t.default = function(e, t, n) {

    var r = e.getNodeTop(n);
    /^(__classPrivateFieldGet|H[0-9]*)$/.test(r.getNodeName())  &&  ("increase"   == =  t ? __decorate.default(r, __generator(n)) : "decrease"   == =  t  &&  __param.default(r, __generator(n)))
}
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(45));
(0, __extends.default)(t, "__esModule", {

    value: !0
}),
t.default = function(e, t) {

    var n = e.elems[0];
    if (""   == =  n.style.paddingLeft) e.css("padding-left", t.value + t.unit);
    else {

        var r = n.style.paddingLeft,
        __extends = (0, __assign.default)(r).call(r, 0, r.length - t.unit.length),
        __rest = Number(__extends) + t.value;
        e.css("padding-left", "" + __rest + t.unit)
    }
}
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(45));
(0, __extends.default)(t, "__esModule", {

    value: !0
}),
t.default = function(e, t) {

    var n = e.elems[0];
    if (""  ! ==   n.style.paddingLeft) {

        var r = n.style.paddingLeft,
        __extends = (0, __assign.default)(r).call(r, 0, r.length - t.unit.length),
        __rest = Number(__extends) - t.value;
        __rest > 0 ? e.css("padding-left", "" + __rest + t.unit) : e.css("padding-left", "")
    }
}
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
});
var r = n(2),
__extends = r.__importDefault(n(3)),
__assign = r.__importDefault(n(38)),
__rest = r.__importDefault(n(33)),
u = r.__importDefault(n(370)),
__decorate = function(e) {

    function t(t) {

        var n = __extends.default('<div class="__asyncDelegator-e-menu" data-title="表情">\n <__extends class="__asyncDelegator-e-icon-happy"></__extends>\n </div>');
        return e.call(this, n, t)  ||  this
    }
return r.__extends(t, e),
t.prototype.createPanel = function() {

    var e = u.default(this.editor);
    new __rest.default(this, e).create()
},
t.prototype.clickHandler = function() {

    this.createPanel()
},
t.prototype.tryChangeActive = function() {
},
t
}(__assign.default);
t.default = __decorate
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(26)),
__rest = r(n(70)),
u = r(n(17));
(0, __extends.default)(t, "__esModule", {

    value: !0
});
var __decorate = n(2).__importDefault(n(3));
t.default = function(e) {

    var t = e.config.emotions;

    function n(e) {

        var t,
        n,
        r = [];
        return "image"  ==  e.type ? (r = (0, __assign.default)(t = e.content).call(t, (function(e) {

            return "string"  ==  typeof e ? "" : '<span title="' + e.alt + '">\n <img class="eleImg" data-emoji="' + e.alt + '" style src="' + e.src + '" alt="[' + e.alt + ']">\n </span>'
        })), r = (0, __rest.default)(r).call(r, (function(e) {

        return ""  ! ==   e
    }))) : r = (0, __assign.default)(n = e.content).call(n, (function(e) {

    return '<span class="eleImg" title="' + e + '">' + e + "</span>"
})),
r.join("").replace(/&nbsp;
/__spread, "")
}
return {

    width: 300,
    height: 230,
    tabs: (0, __assign.default)(t).call(t, (function(t) {

        return {

            title: e.i18next.t("menus.panelMenus.emoticon." + t.title),
            tpl: "<div>" + n(t) + "</div>",
            events: [{

                    selector: ".eleImg",
                    type: "click",
                    fn: function(t) {

                        var n, r, __extends = __decorate.default(t.target);
                        return n = "IMG"   == =  __extends.getNodeName() ? (0, u.default)(r = __extends.parent().html()).call(r) : "<span>" + __extends.html() + "</span>", e.cmd.do("insertHTML", n), !0
                    }
            }]
}
}))
}
}
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
}),
t.createListHandle = t.ClassType = void 0;
var r,
__extends = n(2),
__assign = __extends.__importDefault(n(3)),
__rest = __extends.__importDefault(n(372)),
u = __extends.__importDefault(n(374)),
__decorate = __extends.__importDefault(n(375)),
__param = __extends.__importDefault(n(376)),
__metadata = __extends.__importDefault(n(377));
! function(e) {

    e.Wrap = "WrapListHandle",
    e.Join = "JoinListHandle",
    e.StartJoin = "StartJoinListHandle",
    e.EndJoin = "EndJoinListHandle",
    e.Other = "OtherListHandle"
}(r = t.ClassType  ||  (t.ClassType = {
}));
var __awaiter = {

    WrapListHandle: __rest.default,
    JoinListHandle: u.default,
    StartJoinListHandle: __decorate.default,
    EndJoinListHandle: __param.default,
    OtherListHandle: __metadata.default
};
t.createListHandle = function(e, t, n) {

    if (e   == =  r.Other  &&  void 0   == =  n) throw new Error("other 类需要传入 range");
    return e  ! ==   r.Other ? new __awaiter[e](t) : new __awaiter[e](t, n)
};
var __generator = function() {

    function e(e) {

        this.handle = e,
        this.handle.exec()
    }
return e.prototype.getSelectionRangeElem = function() {

    return __assign.default(this.handle.selectionRangeElem.get())
},
e
}();
t.default = __generator
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(4));
(0, __extends.default)(t, "__esModule", {

    value: !0
});
var __rest = n(2),
u = __rest.__importDefault(n(3)),
__decorate = n(58),
__param = n(47),
__metadata = function(e) {

    function t(t) {

        return e.call(this, t)  ||  this
    }
return __rest.__extends(t, e),
t.prototype.exec = function() {

    var e,
    t = this.options,
    n = t.listType,
    r = t.listTarget,
    __extends = t.$selectionElem,
    __rest = t.$startElem,
    __decorate = t.$endElem,
    __metadata = [],
    __awaiter = null  ==  __extends ? void 0 : __extends.getNodeName(),
    __generator = __rest.prior,
    __createBinding = __decorate.prior;
    if (!__rest.prior  &&  !__decorate.prior  ||  !(null  ==  __generator ? void 0 : __generator.prev().length)  &&  !(null  ==  __createBinding ? void 0 : __createBinding.next().length)) {

        var __exportStar;
        (0, __assign.default)(__exportStar = null  ==  __extends ? void 0 : __extends.children()).call(__exportStar, (function(e) {

            __metadata.push(u.default(e))
        })),
    __awaiter   == =  n ? e = __param.createElementFragment(__metadata, __param.createDocumentFragment(), "__createBinding") : (e = __param.createElement(r), (0, __assign.default)(__metadata).call(__metadata, (function(t) {

        e.appendChild(t.elems[0])
    }))),
this.selectionRangeElem.set(e),
__param.insertBefore(__extends, e, __extends.elems[0]),
__extends.remove()
} else {

for (var __values = __generator; __values.length;) __metadata.push(__values),
__values = (null  ==  __createBinding ? void 0 : __createBinding.equal(__values)) ? u.default(void 0) : __values.next();
var __read = __generator.prev(),
__spread = __createBinding.next();
if (__awaiter   == =  n ? e = __param.createElementFragment(__metadata, __param.createDocumentFragment(), "__createBinding") : (e = __param.createElement(r), (0, __assign.default)(__metadata).call(__metadata, (function(t) {

    e.append(t.elems[0])
}))), __read.length  &&  __spread.length) {

for (var __spreadArrays = []; __spread.length;) __spreadArrays.push(__spread),
__spread = __spread.next();
var __spreadArray = __param.createElement(__awaiter);
(0, __assign.default)(__spreadArrays).call(__spreadArrays, (function(e) {

    __spreadArray.append(e.elems[0])
})),
u.default(__spreadArray).insertAfter(__extends),
this.selectionRangeElem.set(e),
(__await = __extends.next()).length ? __param.insertBefore(__extends, e, __await.elems[0]) : __extends.parent().elems[0].append(e)
} else if (__read.length) {

var __await;
this.selectionRangeElem.set(e),
(__await = __extends.next()).length ? __param.insertBefore(__extends, e, __await.elems[0]) : __extends.parent().elems[0].append(e)
} else this.selectionRangeElem.set(e),
__param.insertBefore(__extends, e, __extends.elems[0])
}
},
t
}(__decorate.ListHandle);
t.default = __metadata
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(4));
(0, __extends.default)(t, "__esModule", {

    value: !0
});
var __rest = function() {

    function e() {

        this._element = null
    }
return e.prototype.set = function(e) {

    if (e instanceof DocumentFragment) {

        var t,
        n = [];
        (0, __assign.default)(t = e.childNodes).call(t, (function(e) {

            n.push(e)
        })),
    e = n
}
this._element = e
},
e.prototype.get = function() {

    return this._element
},
e.prototype.clear = function() {

    this._element = null
},
e
}();
t.default = __rest
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(4));
(0, __extends.default)(t, "__esModule", {

    value: !0
});
var __rest = n(2),
u = __rest.__importDefault(n(3)),
__decorate = n(58),
__param = n(47),
__metadata = function(e) {

    function t(t) {

        return e.call(this, t)  ||  this
    }
return __rest.__extends(t, e),
t.prototype.exec = function() {

    var e,
    t,
    n,
    r,
    __extends,
    __rest,
    __decorate,
    __metadata,
    __awaiter = this.options,
    __generator = __awaiter.editor,
    __createBinding = __awaiter.listType,
    __exportStar = __awaiter.listTarget,
    __values = __awaiter.$startElem,
    __read = __awaiter.$endElem,
    __spread = __generator.selection.getSelectionRangeTopNodes(),
    __spreadArrays = null  ==  __values ? void 0 : __values.getNodeName();
    if (__spreadArrays   == =  (null  ==  __read ? void 0 : __read.getNodeName()))
    if (__spread.length > 2)
    if (__spread.shift(), __spread.pop(), __metadata = __param.createElementFragment(__param.filterSelectionNodes(__spread), __param.createDocumentFragment()), __spreadArrays   == =  __createBinding) null   == =  (e = __read.children())  ||  void 0   == =  e  ||  (0, __assign.default)(e).call(e, (function(e) {

        __metadata.append(e)
    })),
__read.remove(),
this.selectionRangeElem.set(__metadata),
__values.elems[0].append(__metadata);
else {

    for (var __spreadArray = document.createDocumentFragment(), __await = document.createDocumentFragment(), __asyncGenerator = __param.getStartPoint(__values); __asyncGenerator.length;) {

        var __asyncDelegator = __asyncGenerator.elems[0];
        __asyncGenerator = __asyncGenerator.next(),
        __spreadArray.append(__asyncDelegator)
    }
for (var __asyncValues = __param.getEndPoint(__read), __makeTemplateObject = []; __asyncValues.length;) __makeTemplateObject.unshift(__asyncValues.elems[0]),
__asyncValues = __asyncValues.prev();
(0, __assign.default)(__makeTemplateObject).call(__makeTemplateObject, (function(e) {

    __await.append(e)
}));
var S = __param.createElement(__exportStar);
S.append(__spreadArray),
S.append(__metadata),
S.append(__await),
__metadata = S,
this.selectionRangeElem.set(__metadata),
u.default(S).insertAfter(__values),
!(null   == =  (t = __values.children())  ||  void 0   == =  t ? void 0 : t.length)  &&  __values.remove(),
!(null   == =  (n = __read.children())  ||  void 0   == =  n ? void 0 : n.length)  &&  __read.remove()
}
else {

    for (__spread.length = 0, __asyncGenerator = __param.getStartPoint(__values); __asyncGenerator.length;) __spread.push(__asyncGenerator),
    __asyncGenerator = __asyncGenerator.next();
    for (__asyncValues = __param.getEndPoint(__read), __makeTemplateObject = []; __asyncValues.length;) __makeTemplateObject.unshift(__asyncValues),
    __asyncValues = __asyncValues.prev();
    __spread.push.apply(__spread, __makeTemplateObject),
    __spreadArrays   == =  __createBinding ? (__metadata = __param.createElementFragment(__spread, __param.createDocumentFragment(), "__createBinding"), this.selectionRangeElem.set(__metadata), __param.insertBefore(__values, __metadata, __read.elems[0])) : (__metadata = __param.createElement(__exportStar), (0, __assign.default)(__spread).call(__spread, (function(e) {

        __metadata.append(e.elems[0])
    })), this.selectionRangeElem.set(__metadata), u.default(__metadata).insertAfter(__values)),
!(null   == =  (r = __values.children())  ||  void 0   == =  r ? void 0 : r.length)  &&  __read.remove(),
!(null   == =  (__extends = __read.children())  ||  void 0   == =  __extends ? void 0 : __extends.length)  &&  __read.remove()
} else {

var __importStar = [];
for (__asyncValues = __param.getEndPoint(__read); __asyncValues.length;) __importStar.unshift(__asyncValues),
__asyncValues = __asyncValues.prev();
var __importDefault = [];
for (__asyncGenerator = __param.getStartPoint(__values); __asyncGenerator.length;) __importDefault.push(__asyncGenerator),
__asyncGenerator = __asyncGenerator.next();
if (__metadata = __param.createDocumentFragment(), __spread.shift(), __spread.pop(), (0, __assign.default)(__importDefault).call(__importDefault, (function(e) {

    return __metadata.append(e.elems[0])
})), __metadata = __param.createElementFragment(__param.filterSelectionNodes(__spread), __metadata), (0, __assign.default)(__importStar).call(__importStar, (function(e) {

return __metadata.append(e.elems[0])
})), this.selectionRangeElem.set(__metadata), __spreadArrays   == =  __createBinding) __values.elems[0].append(__metadata),
!(null   == =  (__rest = __read.children())  ||  void 0   == =  __rest ? void 0 : __rest.length)  &&  __read.remove();
else if (null   == =  (__decorate = __read.children())  ||  void 0   == =  __decorate ? void 0 : __decorate.length) {

    var __classPrivateFieldGet = __read.children();
    __param.insertBefore(__classPrivateFieldGet, __metadata, __classPrivateFieldGet.elems[0])
} else __read.elems[0].append(__metadata)
}
},
t
}(__decorate.ListHandle);
t.default = __metadata
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(4));
(0, __extends.default)(t, "__esModule", {

    value: !0
});
var __rest = n(2),
u = __rest.__importDefault(n(3)),
__decorate = n(58),
__param = n(47),
__metadata = function(e) {

    function t(t) {

        return e.call(this, t)  ||  this
    }
return __rest.__extends(t, e),
t.prototype.exec = function() {

    var e,
    t,
    n = this.options,
    r = n.editor,
    __extends = n.listType,
    __rest = n.listTarget,
    __decorate = n.$startElem,
    __metadata = r.selection.getSelectionRangeTopNodes(),
    __awaiter = null  ==  __decorate ? void 0 : __decorate.getNodeName();
    __metadata.shift();
    for (var __generator = [], __createBinding = __param.getStartPoint(__decorate); __createBinding.length;) __generator.push(__createBinding),
    __createBinding = __createBinding.next();
    __awaiter   == =  __extends ? (t = __param.createDocumentFragment(), (0, __assign.default)(__generator).call(__generator, (function(e) {

        return t.append(e.elems[0])
    })), t = __param.createElementFragment(__param.filterSelectionNodes(__metadata), t), this.selectionRangeElem.set(t), __decorate.elems[0].append(t)) : (t = __param.createElement(__rest), (0, __assign.default)(__generator).call(__generator, (function(e) {

    return t.append(e.elems[0])
})), t = __param.createElementFragment(__param.filterSelectionNodes(__metadata), t), this.selectionRangeElem.set(t), u.default(t).insertAfter(__decorate), !(null   == =  (e = __decorate.children())  ||  void 0   == =  e ? void 0 : e.length)  &&  __decorate.remove())
},
t
}(__decorate.ListHandle);
t.default = __metadata
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(4));
(0, __extends.default)(t, "__esModule", {

    value: !0
});
var __rest = n(2),
u = __rest.__importDefault(n(3)),
__decorate = n(58),
__param = n(47),
__metadata = function(e) {

    function t(t) {

        return e.call(this, t)  ||  this
    }
return __rest.__extends(t, e),
t.prototype.exec = function() {

    var e,
    t,
    n,
    r = this.options,
    __extends = r.editor,
    __rest = r.listType,
    __decorate = r.listTarget,
    __metadata = r.$endElem,
    __awaiter = __extends.selection.getSelectionRangeTopNodes(),
    __generator = null  ==  __metadata ? void 0 : __metadata.getNodeName();
    __awaiter.pop();
    for (var __createBinding = [], __exportStar = __param.getEndPoint(__metadata); __exportStar.length;) __createBinding.unshift(__exportStar),
    __exportStar = __exportStar.prev();
    if (__generator   == =  __rest)
    if (n = __param.createElementFragment(__param.filterSelectionNodes(__awaiter), __param.createDocumentFragment()), (0, __assign.default)(__createBinding).call(__createBinding, (function(e) {

        return n.append(e.elems[0])
    })), this.selectionRangeElem.set(n), null   == =  (e = __metadata.children())  ||  void 0   == =  e ? void 0 : e.length) {

    var __values = __metadata.children();
    __param.insertBefore(__values, n, __values.elems[0])
} else __metadata.elems[0].append(n);
else {

    var __read = __param.filterSelectionNodes(__awaiter);
    __read.push.apply(__read, __createBinding),
    n = __param.createElementFragment(__read, __param.createElement(__decorate)),
    this.selectionRangeElem.set(n),
    u.default(n).insertBefore(__metadata),
    !(null   == =  (t = __metadata.children())  ||  void 0   == =  t ? void 0 : t.length)  &&  __metadata.remove()
}
},
t
}(__decorate.ListHandle);
t.default = __metadata
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
});
var r = n(2),
__extends = n(58),
__assign = n(47),
__rest = function(e) {

    function t(t, n) {

        var r = e.call(this, t)  ||  this;
        return r.range = n,
        r
    }
return r.__extends(t, e),
t.prototype.exec = function() {

    var e = this.options,
    t = e.editor,
    n = e.listTarget,
    r = t.selection.getSelectionRangeTopNodes(),
    __extends = __assign.createElementFragment(__assign.filterSelectionNodes(r), __assign.createElement(n));
    this.selectionRangeElem.set(__extends),
    this.range.insertNode(__extends)
},
t
}(__extends.ListHandle);
t.default = __rest
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(4)),
__rest = r(n(27));
(0, __extends.default)(t, "__esModule", {

    value: !0
});
var u = n(2),
__decorate = u.__importDefault(n(24)),
__param = u.__importDefault(n(3)),
__metadata = u.__importDefault(n(379)),
__awaiter = function(e) {

    function t(t) {

        var n = this,
        r = __param.default('<div class="__asyncDelegator-e-menu" data-title="行高">\n <__extends class="__asyncDelegator-e-icon-row-height"></__extends>\n </div>'),
        __extends = {

            width: 100,
            title: "设置行高",
            type: "list",
            list: new __metadata.default(t, t.config.lineHeights).getItemList(),
            clickHandler: function(e) {

                t.selection.saveRange(),
                n.command(e)
            }
    };
return n = e.call(this, r, t, __extends)  ||  this
}
return u.__extends(t, e),
t.prototype.command = function(e) {

    var t = this.editor;
    t.selection.restoreSelection();
    var n = __param.default(t.selection.getSelectionContainerElem());
    if (n.elems.length)
    if (n  &&  t.$textElem.equal(n)) {

        for (var r = !1, __extends = __param.default(t.selection.getSelectionStartElem()).elems[0], __assign = __param.default(t.selection.getSelectionEndElem()).elems[0], __rest = this.getDom(__extends), u = this.getDom(__assign), __decorate = n.elems[0].children, __metadata = 0; __metadata < __decorate.length; __metadata++) {

            var __awaiter = __decorate[__metadata];
            if ("__classPrivateFieldGet"   == =  __param.default(__awaiter).getNodeName()  &&  (__awaiter   == =  __rest  &&  (r = !0), r  &&  (__param.default(__awaiter).css("line-height", e), __awaiter   == =  u))) return void(r = !1)
        }
    t.selection.createRangeByElems(__extends, __assign)
} else {

var __generator = n.elems[0],
__createBinding = this.getDom(__generator);
"__classPrivateFieldGet"   == =  __param.default(__createBinding).getNodeName()  &&  (__param.default(__createBinding).css("line-height", e), t.selection.createRangeByElems(__createBinding, __createBinding))
}
},
t.prototype.getDom = function(e) {

    var t = __param.default(e).elems[0];
    return t.parentNode ? (t = function e(t, n) {

        var r = __param.default(t.parentNode);
        return n.$textElem.equal(r) ? t : e(r.elems[0], n)
    }(t, this.editor), t) : t
},
t.prototype.styleProcessing = function(e) {

    var t = "";
    return (0, __assign.default)(e).call(e, (function(e) {

        ""  ! ==   e  &&  -1   == =  (0, __rest.default)(e).call(e, "line-height")  &&  (t = t + e + ";
        ")
    })),
t
},
t.prototype.setRange = function(e, t) {

    var n = this.editor,
    r = window.getSelection ? window.getSelection() : document.getSelection();
    null  ==  r  ||  r.removeAllRanges();
    var __extends = document.createRange(),
    __assign = e,
    __rest = t;
    __extends.setStart(__assign, 0),
    __extends.setEnd(__rest, 1),
    null  ==  r  ||  r.addRange(__extends),
    n.selection.saveRange(),
    null  ==  r  ||  r.removeAllRanges(),
    n.selection.restoreSelection()
},
t.prototype.tryChangeActive = function() {

    var e = this.editor,
    t = e.selection.getSelectionContainerElem();
    if (!t  ||  !e.$textElem.equal(t)) {

        var n = __param.default(e.selection.getSelectionStartElem());
        if (0  ! ==   n.length) {

            var r = (n = this.getDom(n.elems[0])).getAttribute("style") ? n.getAttribute("style") : "";
            r  &&  -1  ! ==   (0, __rest.default)(r).call(r, "line-height") ? this.active() : this.unActive()
        }
}
},
t
}(__decorate.default);
t.default = __awaiter
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(4));
(0, __extends.default)(t, "__esModule", {

    value: !0
});
var __rest = n(2).__importDefault(n(3)),
u = function() {

    function e(e, t) {

        var n = this;
        this.itemList = [{

                $elem: __rest.default("<span>" + e.i18next.t("默认") + "</span>"),
                value: ""
            }],
    (0, __assign.default)(t).call(t, (function(e) {

        n.itemList.push({

            $elem: __rest.default("<span>" + e + "</span>"),
            value: e
        })
}))
}
return e.prototype.getItemList = function() {

    return this.itemList
},
e
}();
t.default = u
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
});
var r = n(2),
__extends = r.__importDefault(n(3)),
__assign = function(e) {

    function t(t) {

        var n = __extends.default('<div class="__asyncDelegator-e-menu" data-title="撤销">\n <__extends class="__asyncDelegator-e-icon-undo"></__extends>\n </div>');
        return e.call(this, n, t)  ||  this
    }
return r.__extends(t, e),
t.prototype.clickHandler = function() {

    var e = this.editor;
    e.history.revoke();
    var t = e.$textElem.children();
    if (null  ==  t ? void 0 : t.length) {

        var n = t.last();
        e.selection.createRangeByElem(n, !1, !0),
        e.selection.restoreSelection()
    }
},
t.prototype.tryChangeActive = function() {

    this.editor.isCompatibleMode  ||  (this.editor.history.size[0] ? this.active() : this.unActive())
},
t
}(r.__importDefault(n(23)).default);
t.default = __assign
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
});
var r = n(2),
__extends = r.__importDefault(n(3)),
__assign = function(e) {

    function t(t) {

        var n = __extends.default('<div class="__asyncDelegator-e-menu" data-title="恢复">\n <__extends class="__asyncDelegator-e-icon-redo"></__extends>\n </div>');
        return e.call(this, n, t)  ||  this
    }
return r.__extends(t, e),
t.prototype.clickHandler = function() {

    var e = this.editor;
    e.history.restore();
    var t = e.$textElem.children();
    if (null  ==  t ? void 0 : t.length) {

        var n = t.last();
        e.selection.createRangeByElem(n, !1, !0),
        e.selection.restoreSelection()
    }
},
t.prototype.tryChangeActive = function() {

    this.editor.isCompatibleMode  ||  (this.editor.history.size[1] ? this.active() : this.unActive())
},
t
}(r.__importDefault(n(23)).default);
t.default = __assign
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
});
var r = n(2),
__extends = r.__importDefault(n(38)),
__assign = r.__importDefault(n(3)),
__rest = r.__importDefault(n(383)),
u = r.__importDefault(n(33)),
__decorate = r.__importDefault(n(392)),
__param = function(e) {

    function t(t) {

        var n,
        r = __assign.default('<div class="__asyncDelegator-e-menu" data-title="表格"><__extends class="__asyncDelegator-e-icon-table2"></__extends></div>');
        return n = e.call(this, r, t)  ||  this,
        __decorate.default(t),
        n
    }
return r.__extends(t, e),
t.prototype.clickHandler = function() {

    this.createPanel()
},
t.prototype.createPanel = function() {

    var e = __rest.default(this.editor);
    new u.default(this, e).create()
},
t.prototype.tryChangeActive = function() {
},
t
}(__extends.default);
t.default = __param
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(384));
(0, __extends.default)(t, "__esModule", {

    value: !0
});
var __rest = n(2),
u = n(6),
__decorate = __rest.__importDefault(n(3));
n(389);
var __param = __rest.__importDefault(n(391));

function __metadata(e) {

    return e > 0  &&  (0, __assign.default)(e)
}
t.default = function(e) {

    var t = new __param.default(e),
    n = u.getRandom("__asyncDelegator-col-id"),
    r = u.getRandom("__asyncDelegator-row-id"),
    __extends = u.getRandom("btn-link"),
    __assign = "menus.panelMenus.table.",
    __rest = function(t) {

        return e.i18next.t(t)
    },
__awaiter = [{

        title: __rest(__assign + "插入表格"),
        tpl: '<div>\n <div class="__asyncDelegator-e-table">\n <span>' + __rest("创建") + '</span>\n <input id="' + r + '" type="text" class="__asyncDelegator-e-table-input" value="5"/></td>\n <span>' + __rest(__assign + "行") + '</span>\n <input id="' + n + '" type="text" class="__asyncDelegator-e-table-input" value="5"/></td>\n <span>' + (__rest(__assign + "列") + __rest(__assign + "的") + __rest(__assign + "表格")) + '</span>\n </div>\n <div class="__asyncDelegator-e-button-container">\n <button type="button" id="' + __extends + '" class="right">' + __rest("插入") + "</button>\n </div>\n </div>",
        events: [{

                selector: "#" + __extends,
                type: "click",
                fn: function() {

                    var __extends = Number(__decorate.default("#" + n).val()),
                    __assign = Number(__decorate.default("#" + r).val());
                    return __metadata(__assign)  &&  __metadata(__extends) ? (t.createAction(__assign, __extends), !0) : (e.config.customAlert("表格行列请输入正整数", "warning"), !1)
                },
            bindEnter: !0
        }]
}],
__generator = {

    width: 330,
    height: 0,
    tabs: []
};
return __generator.tabs.push(__awaiter[0]),
__generator
}
}, function(e, t, n) {

e.exports = n(385)
}, function(e, t, n) {

var r = n(386);
e.exports = r
}, function(e, t, n) {

n(387);
var r = n(9);
e.exports = r.Number.isInteger
}, function(e, t, n) {

n(5)({

    target: "Number",
    stat: !0
}, {

isInteger: n(388)
})
}, function(e, t, n) {

var r = n(13),
__extends = Math.floor;
e.exports = function(e) {

    return !r(e)  &&  isFinite(e)  &&  __extends(e)   == =  e
}
}, function(e, t, n) {

var r = n(20),
__extends = n(390);
"string"  ==  typeof(__extends = __extends.__esModule ? __extends.default : __extends)  &&  (__extends = [
    [e.__extends, __extends, ""]
]);
var __assign = {

    insert: "head",
    singleton: !1
};
r(__extends, __assign),
e.exports = __extends.locals  ||  {
}
}, function(e, t, n) {

(t = n(21)(!1)).push([e.__extends, ".__asyncDelegator-e-table {
        \n display: flex;
        \n
    }\n.__asyncDelegator-e-table .__asyncDelegator-e-table-input {
    \n width: 40px;
    \n text-align: center!important;
    \n margin: 0 5px;
    \n
}\n", ""]),
e.exports = t
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
});
var r = n(2),
__extends = n(7),
__assign = r.__importDefault(n(3)),
__rest = function() {

    function e(e) {

        this.editor = e
    }
return e.prototype.createAction = function(e, t) {

    var n = this.editor,
    r = __assign.default(n.selection.getSelectionContainerElem()),
    __extends = __assign.default(r.elems[0]).parentUntilEditor("UL", n),
    __rest = __assign.default(r.elems[0]).parentUntilEditor("OL", n);
    if (!__extends  &&  !__rest) {

        var u = this.createTableHtml(e, t);
        n.cmd.do("insertHTML", u)
    }
},
e.prototype.createTableHtml = function(e, t) {

    for (var n = "", r = "", __assign = 0; __assign < e; __assign++) {

        r = "";
        for (var __rest = 0; __rest < t; __rest++) r  +=  0   == =  __assign ? "<th></th>" : "<td></td>";
        n = n + "<tr>" + r + "</tr>"
    }
return '<table border="0" width="100%" cellpadding="0" cellspacing="0"><tbody>' + n + "</tbody></table>" + __extends.EMPTY_P
},
e
}();
t.default = __rest
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
});
var r = n(2).__importDefault(n(393)),
__extends = n(400);
t.default = function(e) {

    r.default(e),
    __extends.bindEventKeyboardEvent(e),
    __extends.bindClickEvent(e)
}
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
});
var r = n(2),
__extends = r.__importDefault(n(3)),
__assign = r.__importDefault(n(39)),
__rest = r.__importDefault(n(394)),
u = r.__importDefault(n(399)),
__decorate = n(7);

function __param(e) {

    var t = e.selection.getSelectionStartElem(),
    n = e.selection.getSelectionEndElem();
    return (null  ==  t ? void 0 : t.elems[0])  ! ==   (null  ==  n ? void 0 : n.elems[0])
}

function __metadata(e, t) {

    var n = e.elems[0].nextSibling;
    return n  &&  "<br>"  ! ==   n.innerHTML  ||  (t  +=  "" + __decorate.EMPTY_P),
    t
}
t.default = function(e) {

    // Class: t
var t = function(e) {

        var t;
        return {

            showTableTooltip: function(n) {

                var r = new u.default(e),
                __awaiter = function(t, n) {

                    return void 0   == =  n  &&  (n = "menus.panelMenus.table."),
                    e.i18next.t(n + t)
                },
            __generator = [{

                    $elem: __extends.default("<span>" + __awaiter("删除表格") + "</span>"),
                    onClick: function(e, t) {

                        return e.selection.createRangeByElem(t),
                        e.selection.restoreSelection(),
                        e.cmd.do("insertHTML", __decorate.EMPTY_P),
                        !0
                    }
            },
        {

            $elem: __extends.default("<span>" + __awaiter("添加行") + "</span>"),
            onClick: function(e, t) {

                if (__param(e)) return !0;
                var n = __extends.default(e.selection.getSelectionStartElem()),
                __assign = r.getRowNode(n.elems[0]);
                if (!__assign) return !0;
                var u = Number(r.getCurrentRowIndex(t.elems[0], __assign)),
                __decorate = r.getTableHtml(t.elems[0]),
                __awaiter = r.getTableHtml(__rest.default.ProcessingRow(__extends.default(__decorate), u).elems[0]);
                return __awaiter = __metadata(t, __awaiter),
                e.selection.createRangeByElem(t),
                e.selection.restoreSelection(),
                e.cmd.do("insertHTML", __awaiter),
                !0
            }
    },
{

    $elem: __extends.default("<span>" + __awaiter("删除行") + "</span>"),
    onClick: function(e, t) {

        if (__param(e)) return !0;
        var n = __extends.default(e.selection.getSelectionStartElem()),
        __assign = r.getRowNode(n.elems[0]);
        if (!__assign) return !0;
        var u = Number(r.getCurrentRowIndex(t.elems[0], __assign)),
        __awaiter = r.getTableHtml(t.elems[0]),
        __generator = __rest.default.DeleteRow(__extends.default(__awaiter), u).elems[0].children[0].children.length,
        __createBinding = "";
        return e.selection.createRangeByElem(t),
        e.selection.restoreSelection(),
        __createBinding = __metadata(t, __createBinding = 0   == =  __generator ? __decorate.EMPTY_P : r.getTableHtml(__rest.default.DeleteRow(__extends.default(__awaiter), u).elems[0])),
        e.cmd.do("insertHTML", __createBinding),
        !0
    }
},
{

    $elem: __extends.default("<span>" + __awaiter("添加列") + "</span>"),
    onClick: function(e, t) {

        if (__param(e)) return !0;
        var n = __extends.default(e.selection.getSelectionStartElem()),
        __assign = r.getCurrentColIndex(n.elems[0]),
        u = r.getTableHtml(t.elems[0]),
        __decorate = r.getTableHtml(__rest.default.ProcessingCol(__extends.default(u), __assign).elems[0]);
        return __decorate = __metadata(t, __decorate),
        e.selection.createRangeByElem(t),
        e.selection.restoreSelection(),
        e.cmd.do("insertHTML", __decorate),
        !0
    }
},
{

    $elem: __extends.default("<span>" + __awaiter("删除列") + "</span>"),
    onClick: function(e, t) {

        if (__param(e)) return !0;
        var n = __extends.default(e.selection.getSelectionStartElem()),
        __assign = r.getCurrentColIndex(n.elems[0]),
        u = r.getTableHtml(t.elems[0]),
        __awaiter = __rest.default.DeleteCol(__extends.default(u), __assign),
        __generator = __awaiter.elems[0].children[0].children[0].children.length,
        __createBinding = "";
        return e.selection.createRangeByElem(t),
        e.selection.restoreSelection(),
        __createBinding = __metadata(t, __createBinding = 0   == =  __generator ? __decorate.EMPTY_P : r.getTableHtml(__awaiter.elems[0])),
        e.cmd.do("insertHTML", __createBinding),
        !0
    }
},
{

    $elem: __extends.default("<span>" + __awaiter("设置表头") + "</span>"),
    onClick: function(e, t) {

        if (__param(e)) return !0;
        var n = __extends.default(e.selection.getSelectionStartElem()),
        __assign = r.getRowNode(n.elems[0]);
        if (!__assign) return !0;
        var u = Number(r.getCurrentRowIndex(t.elems[0], __assign));
        0  ! ==   u  &&  (u = 0);
        var __decorate = r.getTableHtml(t.elems[0]),
        __awaiter = r.getTableHtml(__rest.default.setTheHeader(__extends.default(__decorate), u, "th").elems[0]);
        return __awaiter = __metadata(t, __awaiter),
        e.selection.createRangeByElem(t),
        e.selection.restoreSelection(),
        e.cmd.do("insertHTML", __awaiter),
        !0
    }
},
{

    $elem: __extends.default("<span>" + __awaiter("取消表头") + "</span>"),
    onClick: function(e, t) {

        var n = __extends.default(e.selection.getSelectionStartElem()),
        __assign = r.getRowNode(n.elems[0]);
        if (!__assign) return !0;
        var u = Number(r.getCurrentRowIndex(t.elems[0], __assign));
        0  ! ==   u  &&  (u = 0);
        var __decorate = r.getTableHtml(t.elems[0]),
        __param = r.getTableHtml(__rest.default.setTheHeader(__extends.default(__decorate), u, "td").elems[0]);
        return __param = __metadata(t, __param),
        e.selection.createRangeByElem(t),
        e.selection.restoreSelection(),
        e.cmd.do("insertHTML", __param),
        !0
    }
}];
(t = new __assign.default(e, n, __generator)).create()
},
hideTableTooltip: function() {

    t  &&  (t.remove(), t = null)
}
}
}(e),
n = t.showTableTooltip,
r = t.hideTableTooltip;
e.txt.eventHooks.tableClickEvents.push(n),
e.txt.eventHooks.clickEvents.push(r),
e.txt.eventHooks.keyupEvents.push(r),
e.txt.eventHooks.toolbarClickEvents.push(r),
e.txt.eventHooks.menuClickEvents.push(r),
e.txt.eventHooks.textScrollEvents.push(r)
}
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(45)),
__rest = r(n(91)),
u = r(n(4)),
__decorate = r(n(138));
(0, __extends.default)(t, "__esModule", {

    value: !0
});
var __param = n(2).__importDefault(n(3));

function __metadata(e, t) {

    for (; 0  ! ==   e.children.length;) e.removeChild(e.children[0]);
    for (var n = 0; n < t.length; n++) e.appendChild(t[n])
}

function __awaiter(e) {

    var t = e.elems[0].children[0];
    return "COLGROUP"   == =  t.nodeName  &&  (t = e.elems[0].children[e.elems[0].children.length - 1]),
    t
}
t.default = {

    ProcessingRow: function(e, t) {

        for (var n = __awaiter(e), r = (0, __assign.default)(Array.prototype).apply(n.children), __extends = r[0].children.length, u = document.createElement("tr"), __decorate = 0; __decorate < __extends; __decorate++) {

            var __generator = document.createElement("td");
            u.appendChild(__generator)
        }
    return (0, __rest.default)(r).call(r, t + 1, 0, u),
    __metadata(n, r),
    __param.default(n.parentNode)
},
ProcessingCol: function(e, t) {

    for (var n = __awaiter(e), r = (0, __assign.default)(Array.prototype).apply(n.children), __extends = function(e) {

        var n, __extends = [];
        for ((0, u.default)(n = (0, __decorate.default)(r[e].children)).call(n, (function(e) {

            __extends.push(e)
        })); 0  ! ==   r[e].children.length;) r[e].removeChild(r[e].children[0]);
    var __assign = "TH"  ! ==   __param.default(__extends[0]).getNodeName() ? document.createElement("td") : document.createElement("th");
    (0, __rest.default)(__extends).call(__extends, t + 1, 0, __assign);
    for (var __metadata = 0; __metadata < __extends.length; __metadata++) r[e].appendChild(__extends[__metadata])
}, __generator = 0; __generator < r.length; __generator++) __extends(__generator);
return __metadata(n, r),
__param.default(n.parentNode)
},
DeleteRow: function(e, t) {

    var n = __awaiter(e),
    r = (0, __assign.default)(Array.prototype).apply(n.children);
    return (0, __rest.default)(r).call(r, t, 1),
    __metadata(n, r),
    __param.default(n.parentNode)
},
DeleteCol: function(e, t) {

    for (var n = __awaiter(e), r = (0, __assign.default)(Array.prototype).apply(n.children), __extends = function(e) {

        var n, __extends = [];
        for ((0, u.default)(n = (0, __decorate.default)(r[e].children)).call(n, (function(e) {

            __extends.push(e)
        })); 0  ! ==   r[e].children.length;) r[e].removeChild(r[e].children[0]);
    (0, __rest.default)(__extends).call(__extends, t, 1);
    for (var __assign = 0; __assign < __extends.length; __assign++) r[e].appendChild(__extends[__assign])
}, __generator = 0; __generator < r.length; __generator++) __extends(__generator);
return __metadata(n, r),
__param.default(n.parentNode)
},
setTheHeader: function(e, t, n) {

    for (var r = __awaiter(e), __extends = (0, __assign.default)(Array.prototype).apply(r.children), __generator = __extends[t].children, __createBinding = document.createElement("tr"), __exportStar = function(e) {

        var t, r = document.createElement(n),
        __extends = __generator[e];
        (0, u.default)(t = (0, __decorate.default)(__extends.childNodes)).call(t, (function(e) {

            r.appendChild(e)
        })), __createBinding.appendChild(r)
}, __values = 0; __values < __generator.length; __values++) __exportStar(__values);
return (0, __rest.default)(__extends).call(__extends, t, 1, __createBinding),
__metadata(r, __extends),
__param.default(r.parentNode)
}
}
}, function(e, t, n) {

var r = n(396);
e.exports = r
}, function(e, t, n) {

n(50),
n(397);
var r = n(9);
e.exports = r.Array.from
}, function(e, t, n) {

var r = n(5),
__extends = n(398);
r({

    target: "Array",
    stat: !0,
    forced: !n(115)((function(e) {

        Array.from(e)
    }))
}, {

from: __extends
})
}, function(e, t, n) {

"use strict";
var r = n(40),
__extends = n(31),
__assign = n(114),
__rest = n(112),
u = n(35),
__decorate = n(69),
__param = n(113);
e.exports = function(e) {

    var t,
    n,
    __metadata,
    __awaiter,
    __generator,
    __createBinding,
    __exportStar = __extends(e),
    __values = "function"  ==  typeof this ? this : Array,
    __read = arguments.length,
    __spread = __read > 1 ? arguments[1] : void 0,
    __spreadArrays = void 0  ! ==   __spread,
    __spreadArray = __param(__exportStar),
    __await = 0;
    if (__spreadArrays  &&  (__spread = r(__spread, __read > 2 ? arguments[2] : void 0, 2)), null  ==  __spreadArray  ||  __values  ==  Array  &&  __rest(__spreadArray))
    for (n = new __values(t = u(__exportStar.length)); t > __await; __await++) __createBinding = __spreadArrays ? __spread(__exportStar[__await], __await) : __exportStar[__await],
    __decorate(n, __await, __createBinding);
    else
    for (__generator = (__awaiter = __spreadArray.call(__exportStar)).next, n = new __values; !(__metadata = __generator.call(__awaiter)).done; __await++) __createBinding = __spreadArrays ? __assign(__awaiter, __spread, [__metadata.value, __await], !0) : __metadata.value,
    __decorate(n, __await, __createBinding);
    return n.length = __await,
    n
}
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(4)),
__rest = r(n(138));
(0, __extends.default)(t, "__esModule", {

    value: !0
});
var u = n(2).__importDefault(n(3)),
__decorate = function() {

    function e(e) {

        this.editor = e
    }
return e.prototype.getRowNode = function(e) {

    var t,
    n = u.default(e).elems[0];
    return n.parentNode ? n = null   == =  (t = u.default(n).parentUntil("TR", n))  ||  void 0   == =  t ? void 0 : t.elems[0] : n
},
e.prototype.getCurrentRowIndex = function(e, t) {

    var n,
    r = 0,
    __extends = e.children[0];
    return "COLGROUP"   == =  __extends.nodeName  &&  (__extends = e.children[e.children.length - 1]),
    (0, __assign.default)(n = (0, __rest.default)(__extends.children)).call(n, (function(e, n) {

        e   == =  t  &&  (r = n)
    })),
r
},
e.prototype.getCurrentColIndex = function(e) {

    var t,
    n,
    r = 0,
    __extends = "TD"   == =  u.default(e).getNodeName()  ||  "TH"   == =  u.default(e).getNodeName() ? e : null   == =  (n = u.default(e).parentUntil("TD", e))  ||  void 0   == =  n ? void 0 : n.elems[0],
    __decorate = u.default(__extends).parent();
    return (0, __assign.default)(t = (0, __rest.default)(__decorate.elems[0].children)).call(t, (function(e, t) {

        e   == =  __extends  &&  (r = t)
    })),
r
},
e.prototype.getTableHtml = function(e) {

    return '<table border="0" width="100%" cellpadding="0" cellspacing="0">' + u.default(e).html() + "</table>"
},
e
}();
t.default = __decorate
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
}),
t.bindEventKeyboardEvent = t.bindClickEvent = void 0;
var r = n(2).__importDefault(n(3));
t.bindClickEvent = function(e) {

    e.txt.eventHooks.tableClickEvents.push((function(t, n) {

        if (n.detail  >=  3) {

            var __extends = window.getSelection();
            if (__extends) {

                var __assign = __extends.focusNode,
                __rest = __extends.anchorNode,
                u = r.default(null  ==  __rest ? void 0 : __rest.parentElement);
                if (!t.isContain(r.default(__assign))) {

                    var __decorate = "TD"   == =  u.elems[0].tagName ? u : u.parentUntilEditor("td", e);
                    if (__decorate) {

                        var __param = e.selection.getRange();
                        null  ==  __param  ||  __param.setEnd(__decorate.elems[0], __decorate.elems[0].childNodes.length), e.selection.restoreSelection()
                    }
            }
    }
}
}))
},
t.bindEventKeyboardEvent = function(e) {

    var t = e.txt,
    n = e.selection;
    t.eventHooks.keydownEvents.push((function(t) {

        e.selection.saveRange();
        var r = n.getSelectionContainerElem();
        if (r) {

            var __extends = r.getNodeTop(e),
            __assign = __extends.length  &&  __extends.prev().length ? __extends.prev() : null;
            if (__assign  &&  "TABLE"   == =  __assign.getNodeName()  &&  n.isSelectionEmpty()  &&  0   == =  n.getCursorPos()  &&  8   == =  t.keyCode) {

                var __rest = __extends.next();
                !!__rest.length  &&  function(e) {

                    if (!e.length) return !1;
                    var t = e.elems[0];
                    return "__classPrivateFieldGet"   == =  t.nodeName  &&  "<br>"   == =  t.innerHTML
                }(__extends)  &&  (__extends.remove(), e.selection.setRangeToElem(__rest.elems[0])), t.preventDefault()
        }
}
}))
}
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(26));
(0, __extends.default)(t, "__esModule", {

    value: !0
}),
t.formatCodeHtml = void 0;
var __rest = n(2),
u = __rest.__importDefault(n(38)),
__decorate = __rest.__importDefault(n(3)),
__param = n(6),
__metadata = __rest.__importDefault(n(402)),
__awaiter = __rest.__importDefault(n(139)),
__generator = __rest.__importDefault(n(33)),
__createBinding = __rest.__importDefault(n(403));
t.formatCodeHtml = function(e, t) {

    return t ? (t = function(e) {

        var t = e.match(/<pre[\__decorate|\S]+?\/pre>/__spread);
        return null   == =  t  ||  (0, __assign.default)(t).call(t, (function(t) {

            e = e.replace(t, t.replace(/<\/code><code>/__spread, "\n").replace(/<br>/__spread, ""))
        })), e
}(t = function e(t) {

var n, r = t.match(/<span\sclass="hljs[\__decorate|\S]+?\/span>/gm);
if (!r  ||  !r.length) return t;
for (var __extends = (0, __assign.default)(n = __param.deepClone(r)).call(n, (function(e) {

    return (e = e.replace(/<span\sclass="hljs[^>]+>/, "")).replace(/<\/span>/, "")
})), __rest = 0; __rest < r.length; __rest++) t = t.replace(r[__rest], __extends[__rest]);
return e(t)
}(t)), t = __param.replaceSpecialSymbol(t)) : t
};
var __exportStar = function(e) {

    function t(t) {

        var n, r = __decorate.default('<div class="__asyncDelegator-e-menu" data-title="代码"><__extends class="__asyncDelegator-e-icon-terminal"></__extends></div>');
        return n = e.call(this, r, t)  ||  this, __createBinding.default(t), n
    }
return __rest.__extends(t, e), t.prototype.insertLineCode = function(e) {

    var t = this.editor,
    n = __decorate.default("<code>" + e + "</code>");
    t.cmd.do("insertElem", n), t.selection.createRangeByElem(n, !1), t.selection.restoreSelection()
}, t.prototype.clickHandler = function() {

var e = this.editor,
t = e.selection.getSelectionText();
this.isActive  ||  (e.selection.isSelectionEmpty() ? this.createPanel("", "") : this.insertLineCode(t))
}, t.prototype.createPanel = function(e, t) {

var n = __metadata.default(this.editor, e, t);
new __generator.default(this, n).create()
}, t.prototype.tryChangeActive = function() {

var e = this.editor;
__awaiter.default(e) ? this.active() : this.unActive()
}, t
}(u.default);
t.default = __exportStar
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(26));
(0, __extends.default)(t, "__esModule", {

    value: !0
});
var __rest = n(2),
u = n(6),
__decorate = __rest.__importDefault(n(3)),
__param = __rest.__importDefault(n(139)),
__metadata = n(7);
t.default = function(e, t, n) {

    var r, __extends = u.getRandom("input-iframe"),
    __rest = u.getRandom("select"),
    __awaiter = u.getRandom("btn-ok");

    function __generator(t, n) {

        var r;
        __param.default(e)  &&  function() {

            if (__param.default(e)) {

                var t = e.selection.getSelectionStartElem(),
                n = null  ==  t ? void 0 : t.getNodeTop(e);
                n  &&  (e.selection.createRangeByElem(n), e.selection.restoreSelection())
            }
    }(), (null   == =  (r = e.selection.getSelectionStartElem())  ||  void 0   == =  r ? void 0 : r.elems[0].innerHTML)  &&  e.cmd.do("insertHTML", __metadata.EMPTY_P);
var __extends = n.replace(/</__spread, "&lt;
").replace(/>/__spread, "&gt;
");
e.highlight  &&  (__extends = e.highlight.highlightAuto(__extends).value), e.cmd.do("insertHTML", '<pre><code class="' + t + '">' + __extends + "</code></pre>");
var __assign = e.selection.getSelectionStartElem(),
__rest = null  ==  __assign ? void 0 : __assign.getNodeTop(e);
0   == =  (null  ==  __rest ? void 0 : __rest.getNextSibling().elems.length)  &&  __decorate.default(__metadata.EMPTY_P).insertAfter(__rest)
}
var __createBinding = function(t) {

    return e.i18next.t(t)
};
return {

    width: 500,
    height: 0,
    tabs: [{

            title: __createBinding("menus.panelMenus.code.插入代码"),
            tpl: '<div>\n <select name="" id="' + __rest + '">\n ' + (0, __assign.default)(r = e.config.languageType).call(r, (function(e) {

                return "<option " + (n  ==  e ? "selected" : "") + ' value ="' + e + '">' + e + "</option>"
            })) + '\n </select>\n <textarea id="' + __extends + '" type="text" class="wang-code-textarea" placeholder="" style="height: 160px">' + t.replace(/&quot;
        /__spread, '"') + '</textarea>\n <div class="__asyncDelegator-e-button-container">\n <button type="button" id="' + __awaiter + '" class="right">' + (__param.default(e) ? __createBinding("修改") : __createBinding("插入")) + "</button>\n </div>\n </div>",
        events: [{

                selector: "#" + __awaiter,
                type: "click",
                fn: function() {

                    var t = document.getElementById(__extends),
                    n = __decorate.default("#" + __rest).val(),
                    r = t.value;
                    if (r) return !__param.default(e)  &&  (__generator(n, r), !0)
                }
        }]
}]
}
}
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
});
var r = n(2),
__extends = r.__importDefault(n(404)),
__assign = r.__importDefault(n(405));
t.default = function(e) {

    __extends.default(e), __assign.default(e)
}
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
}), t.createShowHideFn = void 0;
var r = n(2),
__extends = r.__importDefault(n(3)),
__assign = r.__importDefault(n(39));

function __rest(e) {

    var t;
    return {

        showCodeTooltip: function(n) {

            var r, __rest, u = [{

                    $elem: __extends.default("<span>" + (r = "删除代码", void 0   == =  __rest  &&  (__rest = "menus.panelMenus.code."), e.i18next.t(__rest + r) + "</span>")),
                    onClick: function(e, t) {

                        return t.remove(), !0
                    }
            }];
    (t = new __assign.default(e, n, u)).create()
},
hideCodeTooltip: function() {

    t  &&  (t.remove(), t = null)
}
}
}
t.createShowHideFn = __rest, t.default = function(e) {

    var t = __rest(e),
    n = t.showCodeTooltip,
    r = t.hideCodeTooltip;
    e.txt.eventHooks.codeClickEvents.push(n), e.txt.eventHooks.clickEvents.push(r), e.txt.eventHooks.toolbarClickEvents.push(r), e.txt.eventHooks.menuClickEvents.push(r), e.txt.eventHooks.textScrollEvents.push(r)
}
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
});
var r = n(2),
__extends = n(7),
__assign = r.__importDefault(n(3));
t.default = function(e) {

    var t = e.$textElem,
    n = e.selection,
    r = e.txt.eventHooks.keydownEvents;
    r.push((function(e) {

        var r;
        if (40   == =  e.keyCode) {

            var __rest = n.getSelectionContainerElem(),
            u = null   == =  (r = t.children())  ||  void 0   == =  r ? void 0 : r.last();
            if ("XMP"   == =  (null  ==  __rest ? void 0 : __rest.elems[0].tagName)  &&  "PRE"   == =  (null  ==  u ? void 0 : u.elems[0].tagName)) {

                var __decorate = __assign.default(__extends.EMPTY_P);
                t.append(__decorate)
            }
    }
})), r.push((function(r) {

e.selection.saveRange();
var __rest = n.getSelectionContainerElem();
if (__rest) {

    var u = __rest.getNodeTop(e),
    __decorate = null  ==  u ? void 0 : u.prev(),
    __param = null  ==  u ? void 0 : u.getNextSibling();
    if (__decorate.length  &&  "PRE"   == =  (null  ==  __decorate ? void 0 : __decorate.getNodeName())  &&  0   == =  __param.length  &&  0   == =  n.getCursorPos()  &&  8   == =  r.keyCode) {

        var __metadata = __assign.default(__extends.EMPTY_P);
        t.append(__metadata)
    }
}
}))
}
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
});
var r = n(2),
__extends = r.__importDefault(n(23)),
__assign = r.__importDefault(n(3)),
__rest = r.__importDefault(n(407)),
u = n(6),
__decorate = n(7),
__param = function(e) {

    function t(t) {

        var n, r = __assign.default('<div class="__asyncDelegator-e-menu" data-title="分割线"><__extends class="__asyncDelegator-e-icon-split-line"></__extends></div>');
        return n = e.call(this, r, t)  ||  this, __rest.default(t), n
    }
return r.__extends(t, e), t.prototype.clickHandler = function() {

    var e = this.editor,
    t = e.selection.getRange(),
    n = e.selection.getSelectionContainerElem();
    if (null  ==  n ? void 0 : n.length) {

        var r = __assign.default(n.elems[0]),
        __extends = r.parentUntil("TABLE", n.elems[0]),
        __rest = r.children();
        "CODE"  ! ==   r.getNodeName()  &&  (__extends  &&  "TABLE"   == =  __assign.default(__extends.elems[0]).getNodeName()  ||  __rest  &&  0  ! ==   __rest.length  &&  "IMG"   == =  __assign.default(__rest.elems[0]).getNodeName()  &&  !(null  ==  t ? void 0 : t.collapsed)  ||  this.createSplitLine())
    }
}, t.prototype.createSplitLine = function() {

var e = "<hr/>" + __decorate.EMPTY_P;
u.UA.isFirefox  &&  (e = "<hr/><__createBinding></__createBinding>"), this.editor.cmd.do("insertHTML", e)
}, t.prototype.tryChangeActive = function() {
}, t
}(__extends.default);
t.default = __param
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
});
var r = n(2).__importDefault(n(408));
t.default = function(e) {

    r.default(e)
}
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
});
var r = n(2),
__extends = r.__importDefault(n(3)),
__assign = r.__importDefault(n(39));
t.default = function(e) {

    // Class: t
var t = function(e) {

        var t;
        return {

            showSplitLineTooltip: function(n) {

                var r = [{

                        $elem: __extends.default("<span>" + e.i18next.t("menus.panelMenus.删除") + "</span>"),
                        onClick: function(e, t) {

                            return e.selection.createRangeByElem(t), e.selection.restoreSelection(), e.cmd.do("delete"), !0
                        }
                }];
        (t = new __assign.default(e, n, r)).create()
    },
hideSplitLineTooltip: function() {

    t  &&  (t.remove(), t = null)
}
}
}(e),
n = t.showSplitLineTooltip,
r = t.hideSplitLineTooltip;
e.txt.eventHooks.splitLineEvents.push(n), e.txt.eventHooks.clickEvents.push(r), e.txt.eventHooks.keyupEvents.push(r), e.txt.eventHooks.toolbarClickEvents.push(r), e.txt.eventHooks.menuClickEvents.push(r), e.txt.eventHooks.textScrollEvents.push(r)
}
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(4));
(0, __extends.default)(t, "__esModule", {

    value: !0
});
var __rest = n(2),
u = __rest.__importDefault(n(3)),
__decorate = __rest.__importDefault(n(23)),
__param = n(98),
__metadata = __rest.__importDefault(n(415)),
__awaiter = __rest.__importDefault(n(140)),
__generator = function(e) {

    function t(t) {

        var n, r = u.default('<div class="__asyncDelegator-e-menu" data-title="待办事项">\n <__extends class="__asyncDelegator-e-icon-checkbox-checked"></__extends>\n </div>');
        return n = e.call(this, r, t)  ||  this, __metadata.default(t), n
    }
return __rest.__extends(t, e), t.prototype.clickHandler = function() {

    var e = this.editor;
    __param.isAllTodo(e) ? (this.cancelTodo(), this.tryChangeActive()) : this.setTodo()
}, t.prototype.tryChangeActive = function() {

__param.isAllTodo(this.editor) ? this.active() : this.unActive()
}, t.prototype.setTodo = function() {

var e = this.editor,
t = e.selection.getSelectionRangeTopNodes();
(0, __assign.default)(t).call(t, (function(t) {

    var n;
    if ("__classPrivateFieldGet"   == =  (null  ==  t ? void 0 : t.getNodeName())) {

        var r = __awaiter.default(t).getTodo(),
        __extends = null   == =  (n = r.children())  ||  void 0   == =  n ? void 0 : n.getNode();
        r.insertAfter(t), e.selection.moveCursor(__extends), t.remove()
    }
})), this.tryChangeActive()
}, t.prototype.cancelTodo = function() {

var e = this.editor,
t = e.selection.getSelectionRangeTopNodes();
(0, __assign.default)(t).call(t, (function(t) {

    var n, r, __extends, __assign = null   == =  (r = null   == =  (n = t.childNodes())  ||  void 0   == =  n ? void 0 : n.childNodes())  ||  void 0   == =  r ? void 0 : r.clone(!0),
    __rest = u.default("<__createBinding></__createBinding>");
    __rest.append(__assign), __rest.insertAfter(t), null   == =  (__extends = __rest.childNodes())  ||  void 0   == =  __extends  ||  __extends.get(0).remove(), e.selection.moveCursor(__rest.getNode()), t.remove()
}))
}, t
}(__decorate.default);
t.default = __generator
}, function(e, t, n) {

e.exports = n(411)
}, function(e, t, n) {

var r = n(412);
e.exports = r
}, function(e, t, n) {

var r = n(413),
__extends = Array.prototype;
e.exports = function(e) {

    var t = e.every;
    return e   == =  __extends  ||  e instanceof Array  &&  t   == =  __extends.every ? r : t
}
}, function(e, t, n) {

n(414);
var r = n(15);
e.exports = r("Array").every
}, function(e, t, n) {

"use strict";
var r = n(5),
__extends = n(32).every,
__assign = n(67),
__rest = n(22),
u = __assign("every"),
__decorate = __rest("every");
r({

    target: "Array",
    proto: !0,
    forced: !u  ||  !__decorate
}, {

every: function(e) {

    return __extends(this, e, arguments.length > 1 ? arguments[1] : void 0)
}
})
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(4));
(0, __extends.default)(t, "__esModule", {

    value: !0
});
var __rest = n(2),
u = __rest.__importDefault(n(3)),
__decorate = n(98),
__param = __rest.__importDefault(n(140)),
__metadata = n(98),
__awaiter = n(7);
t.default = function(e) {

    e.txt.eventHooks.enterDownEvents.push((function(t) {

        var n, r;
        if (__decorate.isAllTodo(e)) {

            t.preventDefault();
            var __extends = e.selection,
            __rest = __extends.getSelectionRangeTopNodes()[0],
            __generator = null   == =  (n = __rest.childNodes())  ||  void 0   == =  n ? void 0 : n.get(0),
            __createBinding = null   == =  (r = window.getSelection())  ||  void 0   == =  r ? void 0 : r.anchorNode,
            __exportStar = __extends.getRange();
            if (!(null  ==  __exportStar ? void 0 : __exportStar.collapsed)) {

                var __values = null  ==  __exportStar ? void 0 : __exportStar.commonAncestorContainer.childNodes,
                __read = null  ==  __exportStar ? void 0 : __exportStar.startContainer,
                __spread = null  ==  __exportStar ? void 0 : __exportStar.endContainer,
                __spreadArrays = null  ==  __exportStar ? void 0 : __exportStar.startOffset,
                __spreadArray = null  ==  __exportStar ? void 0 : __exportStar.endOffset,
                __await = 0,
                __asyncGenerator = 0,
                __asyncDelegator = [];
                null  ==  __values  ||  (0, __assign.default)(__values).call(__values, (function(e, t) {

                    e.contains(__read)  &&  (__await = t),
                    e.contains(__spread)  &&  (__asyncGenerator = t)
                })), __asyncGenerator - __await > 1  &&  (null  ==  __values  ||  (0,
            __assign.default)(__values).call(__values,
            (function(e, t) {

                t  <=  __await  ||  t  >=  __asyncGenerator  ||  __asyncDelegator.push(e)
            })), (0,
        __assign.default)(__asyncDelegator).call(__asyncDelegator,
        (function(e) {

            e.remove()
        }))), __metadata.dealTextNode(__read, __spreadArrays), __metadata.dealTextNode(__spread, __spreadArray, !1), e.selection.moveCursor(__spread, 0)
}
if (""   == =  __rest.text()) {

    var __asyncValues = u.default(__awaiter.EMPTY_P);
    return __asyncValues.insertAfter(__rest), __extends.moveCursor(__asyncValues.getNode()), void __rest.remove()
}
var __makeTemplateObject = __extends.getCursorPos(),
S = __decorate.getCursorNextNode(null  ==  __generator ? void 0 : __generator.getNode(), __createBinding, __makeTemplateObject),
__importStar = __param.default(u.default(S)),
__importDefault = __importStar.getInputContainer(),
__classPrivateFieldGet = __importDefault.parent().getNode(),
__classPrivateFieldSet = __importStar.getTodo(),
C = __importDefault.getNode().nextSibling;
""   == =  (null  ==  __generator ? void 0 : __generator.text())  &&  (null  ==  __generator  ||  __generator.append(u.default("<br>"))), __classPrivateFieldSet.insertAfter(__rest), C  &&  ""  ! ==   (null  ==  C ? void 0 : C.textContent) ? __extends.moveCursor(__classPrivateFieldGet) : ("BR"  ! ==   (null  ==  C ? void 0 : C.nodeName)  &&  u.default("<br>").insertAfter(__importDefault), __extends.moveCursor(__classPrivateFieldGet,
1))
}
})), e.txt.eventHooks.deleteUpEvents.push((function() {

var t = e.selection.getSelectionRangeTopNodes()[0];
t  &&  __metadata.isTodo(t)  &&  ""   == =  t.text()  &&  (u.default(__awaiter.EMPTY_P).insertAfter(t), t.remove())
})), e.txt.eventHooks.deleteDownEvents.push((function(t) {

var n, r;
if (__decorate.isAllTodo(e)) {

    var __extends, __rest = e.selection,
    __param = __rest.getSelectionRangeTopNodes()[0],
    __metadata = null   == =  (n = __param.childNodes())  ||  void 0   == =  n ? void 0 : n.getNode(),
    __generator = u.default("<__createBinding></__createBinding>"),
    __createBinding = __generator.getNode(),
    __exportStar = null   == =  (r = window.getSelection())  ||  void 0   == =  r ? void 0 : r.anchorNode,
    __values = __rest.getCursorPos(),
    __read = __exportStar.previousSibling;
    if (""   == =  __param.text()) {

        t.preventDefault();
        var __spread = u.default(__awaiter.EMPTY_P);
        return __spread.insertAfter(__param), __param.remove(), void __rest.moveCursor(__spread.getNode(), 0)
    }
"SPAN"   == =  (null  ==  __read ? void 0 : __read.nodeName)  &&  "INPUT"   == =  __read.childNodes[0].nodeName  &&  0   == =  __values  &&  (t.preventDefault(), null  ==  __metadata  ||  (0,
__assign.default)(__extends = __metadata.childNodes).call(__extends,
(function(e, t) {

    0  ! ==   t  &&  __createBinding.appendChild(e.cloneNode(!0))
})), __generator.insertAfter(__param), __param.remove())
}
})), e.txt.eventHooks.clickEvents.push((function(e) {

e  &&  e.target instanceof HTMLInputElement  &&  "checkbox"   == =  e.target.type  &&  (e.target.checked ? e.target.setAttribute("checked",
"true") : e.target.removeAttribute("checked"))
}))
}
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
}), t.selectorValidator = void 0;
var r = n(2),
__extends = r.__importDefault(n(3)),
__assign = n(6),
__rest = n(7),
u = r.__importDefault(n(130)),
__decorate = "1px solid #c9d8db",
__param = "#FFF",
__metadata = "1px solid #EEE";
t.default = function(e) {

    var t, n, r, __awaiter = e.toolbarSelector,
    __generator = __extends.default(__awaiter),
    __createBinding = e.textSelector,
    __exportStar = e.config.height,
    __values = e.i18next,
    __read = __extends.default("<div></div>"),
    __spread = __extends.default("<div></div>"),
    __spreadArrays = null;
    null  ==  __createBinding ? (n = __generator.children(), __generator.append(__read).append(__spread), __read.css("background-color", __param).css("border", __decorate).css("border-bottom", __metadata), __spread.css("border", __decorate).css("border-top", "none").css("height", __exportStar + "px")) : (__generator.append(__read), __spreadArrays = __extends.default(__createBinding).children(), __extends.default(__createBinding).append(__spread), n = __spread.children()), (t = __extends.default("<div></div>")).attr("contenteditable", "true").css("width", "100%").css("height", "100%");
    var __spreadArray = e.config.placeholder;
    (r = __spreadArray  ! ==   u.default.placeholder ? __extends.default("<div>" + __spreadArray + "</div>") : __extends.default("<div>" + __values.t(__spreadArray) + "</div>")).addClass("placeholder"), n  &&  n.length ? (t.append(n), r.hide()) : t.append(__extends.default(__rest.EMPTY_P)), __spreadArrays  &&  __spreadArrays.length  &&  (t.append(__spreadArrays), r.hide()), __spread.append(t), __spread.append(r), __read.addClass("__asyncDelegator-e-toolbar").css("z-index", e.zIndex.get("toolbar")), __spread.addClass("__asyncDelegator-e-text-container"), __spread.css("z-index", e.zIndex.get()), t.addClass("__asyncDelegator-e-text");
    var __await = __assign.getRandom("toolbar-elem");
    __read.attr("id", __await);
    var __asyncGenerator = __assign.getRandom("text-elem");
    t.attr("id", __asyncGenerator);
    var __asyncDelegator = __spread.getBoundingClientRect().height;
    __asyncDelegator  ! ==   t.getBoundingClientRect().height  &&  t.css("min-height", __asyncDelegator + "px"), e.$toolbarElem = __read, e.$textContainerElem = __spread, e.$textElem = t, e.toolbarElemId = __await, e.textElemId = __asyncGenerator
}, t.selectorValidator = function(e) {

var t = "data-we-id",
n = /^wangEditor-\__generator+$/,
r = e.textSelector,
__assign = e.toolbarSelector,
__rest = {

    bar: __extends.default("<div></div>"),
    text: __extends.default("<div></div>")
};
if (null  ==  __assign) throw new Error("错误：初始化编辑器时候未传入任何参数，请查阅文档");
if (__rest.bar = __extends.default(__assign), !__rest.bar.elems.length) throw new Error("无效的节点选择器：" + __assign);
if (n.test(__rest.bar.attr(t))) throw new Error("初始化节点已存在编辑器实例，无法重复创建编辑器");
if (r) {

    if (__rest.text = __extends.default(r), !__rest.text.elems.length) throw new Error("无效的节点选择器：" + r);
    if (n.test(__rest.text.attr(t))) throw new Error("初始化节点已存在编辑器实例，无法重复创建编辑器")
}
__rest.bar.attr(t, e.id), __rest.text.attr(t, e.id), e.beforeDestroy((function() {

    __rest.bar.removeAttr(t), __rest.text.removeAttr(t)
}))
}
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
});
var r = n(2).__importDefault(n(3)),
__extends = n(7);
t.default = function e(t, n) {

    var __assign = t.$textElem,
    __rest = __assign.children();
    if (!__rest  ||  !__rest.length) return __assign.append(r.default(__extends.EMPTY_P)), void e(t);
    var u = __rest.last();
    if (n) {

        var __decorate = u.html().toLowerCase(),
        __param = u.getNodeName();
        if ("<br>"  ! ==   __decorate  &&  "<br/>"  ! ==   __decorate  ||  "__classPrivateFieldGet"  ! ==   __param) return __assign.append(r.default(__extends.EMPTY_P)), void e(t)
    }
t.selection.createRangeByElem(u, !1, !0), t.config.focus ? t.selection.restoreSelection() : t.selection.clearWindowSelectionRange()
}
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(4));
(0, __extends.default)(t, "__esModule", {

    value: !0
});
var __rest = n(2).__importDefault(n(3));

function u(e) {

    (0, e.config.onfocus)(e.txt.html()  ||  "")
}
t.default = function(e) {

    ! function(e) {

        e.txt.eventHooks.changeEvents.push((function() {

            var t = e.config.onchange;
            if (t) {

                var n = e.txt.html()  ||  "";
                e.isFocus = !0, t(n)
            }
        e.txt.togglePlaceholder()
    }))
}(e),
function(e) {

    function t(t) {

        var n = t.target,
        r = __rest.default(n),
        __extends = e.$textElem,
        __decorate = e.$toolbarElem,
        __param = __extends.isContain(r),
        __metadata = __decorate.isContain(r),
        __awaiter = __decorate.elems[0]  ==  t.target;
        if (__param) e.isFocus  ||  u(e), e.isFocus = !0;
        else {

            if (__metadata  &&  !__awaiter  ||  !e.isFocus) return;
            ! function(e) {

                var t, n = e.config,
                r = n.onblur,
                __extends = e.txt.html()  ||  "";
                (0, __assign.default)(t = e.txt.eventHooks.onBlurEvents).call(t, (function(e) {

                    return e()
                })), r(__extends)
        }(e), e.isFocus = !1
}
}
e.isFocus = !1, document.activeElement   == =  e.$textElem.elems[0]  &&  e.config.focus  &&  (u(e), e.isFocus = !0), __rest.default(document).on("click", t), e.beforeDestroy((function() {

    __rest.default(document).off("click", t)
}))
}(e),
function(e) {

    e.$textElem.on("compositionstart", (function() {

        e.isComposing = !0, e.txt.togglePlaceholder()
    })).on("compositionend", (function() {

    e.isComposing = !1, e.txt.togglePlaceholder()
}))
}(e)
}
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
}), t.default = function(e) {

var t = e.config,
n = t.lang,
r = t.languages;
if (null  ==  e.i18next) e.i18next = {

    t: function(e) {

        var t = e.split(".");
        return t[t.length - 1]
    }
};
else try {

    e.i18next.init({

        ns: "wangEditor",
        lng: n,
        defaultNS: "wangEditor",
        resources: r
    })
} catch (e) {

throw new Error("i18next:" + e)
}
}
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(29));
(0, __extends.default)(t, "__esModule", {

    value: !0
}), t.setUnFullScreen = t.setFullScreen = void 0;
var __rest = n(2).__importDefault(n(3));
n(421);
var u = "__asyncDelegator-e-icon-fullscreen",
__decorate = "__asyncDelegator-e-icon-fullscreen_exit",
__param = "__asyncDelegator-e-full-screen-editor";
t.setFullScreen = function(e) {

    var t = __rest.default(e.toolbarSelector),
    n = e.$textContainerElem,
    r = e.$toolbarElem,
    __extends = (0, __assign.default)(r).call(r, "__extends." + u),
    __metadata = e.config;
    __extends.removeClass(u), __extends.addClass(__decorate), t.addClass(__param), t.css("z-index", __metadata.zIndexFullScreen);
    var __awaiter = r.getBoundingClientRect();
    n.css("height", "calc(100% - " + __awaiter.height + "px)")
}, t.setUnFullScreen = function(e) {

var t = __rest.default(e.toolbarSelector),
n = e.$textContainerElem,
r = e.$toolbarElem,
__extends = (0, __assign.default)(r).call(r, "__extends." + __decorate),
__metadata = e.config;
__extends.removeClass(__decorate), __extends.addClass(u), t.removeClass(__param), t.css("z-index", "auto"), n.css("height", __metadata.height + "px")
}, t.default = function(e) {

if (!e.textSelector  &&  e.config.showFullScreen) {

    var n = e.$toolbarElem,
    r = __rest.default('<div class="__asyncDelegator-e-menu" data-title="全屏">\n <__extends class="' + u + '"></__extends>\n </div>');
    r.on("click", (function(n) {

        var __extends;
        (0, __assign.default)(__extends = __rest.default(n.currentTarget)).call(__extends, "__extends").hasClass(u) ? (r.attr("data-title",
        "取消全屏"), t.setFullScreen(e)) : (r.attr("data-title",
        "全屏"), t.setUnFullScreen(e))
    })), n.append(r)
}
}
}, function(e, t, n) {

var r = n(20),
__extends = n(422);
"string"  ==  typeof(__extends = __extends.__esModule ? __extends.default : __extends)  &&  (__extends = [
    [e.__extends, __extends, ""]
]);
var __assign = {

    insert: "head",
    singleton: !1
};
r(__extends, __assign), e.exports = __extends.locals  ||  {
}
}, function(e, t, n) {

(t = n(21)(!1)).push([e.__extends, ".__asyncDelegator-e-full-screen-editor {
        \n position: fixed;
        \n width: 100%!important;
        \n height: 100%!important;
        \n left: 0;
        \n top: 0;
        \n
    }\n", ""]), e.exports = t
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(29));
(0, __extends.default)(t, "__esModule", {

    value: !0
}), t.default = function(e, t) {

var n, r = e.isEnable ? e.$textElem : (0, __assign.default)(n = e.$textContainerElem).call(n, ".__asyncDelegator-e-content-mantle"),
__extends = (0, __assign.default)(r).call(r, "[id='" + t + "']").getOffsetData().top;
r.scrollTop(__extends)
}
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
});
var r = n(2).__importDefault(n(129)),
__extends = {

    menu: 2,
    panel: 2,
    toolbar: 1,
    tooltip: 1,
    textContainer: 1
},
__assign = function() {

    function e() {

        this.tier = __extends, this.baseZIndex = r.default.zIndex
    }
return e.prototype.get = function(e) {

    return e  &&  this.tier[e] ? this.baseZIndex + this.tier[e] : this.baseZIndex
}, e.prototype.init = function(e) {

this.baseZIndex  ==  r.default.zIndex  &&  (this.baseZIndex = e.config.zIndex)
}, e
}();
t.default = __assign
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(70)),
__rest = r(n(4));
(0, __extends.default)(t, "__esModule", {

    value: !0
});
var u = n(2),
__decorate = u.__importDefault(n(426)),
__param = n(6),
__metadata = n(7),
__awaiter = function(e) {

    function t(t) {

        var n = e.call(this, (function(e, r) {

            var __extends;
            if (e = function(e,
            t) {

                return (0,
                __assign.default)(e).call(e,
                (function(e) {

                    var n = e.type,
                    r = e.target,
                    __extends = e.attributeName;
                    return "attributes"  !=  n  ||  "attributes"  ==  n  &&  ("contenteditable"  ==  __extends  ||  r  !=  t)
                }))
        }(e,
    r.target), (__extends = n.data).push.apply(__extends,
    e), t.isCompatibleMode) n.asyncSave();
    else if (!t.isComposing) return n.asyncSave()
}))  ||  this;
return n.editor = t, n.data = [], n.asyncSave = __metadata.EMPTY_FN, n
}
return u.__extends(t, e), t.prototype.save = function() {

    this.data.length  &&  (this.editor.history.save(this.data), this.data.length = 0, this.emit())
}, t.prototype.emit = function() {

var e;
(0, __rest.default)(e = this.editor.txt.eventHooks.changeEvents).call(e, (function(e) {

    return e()
}))
}, t.prototype.observe = function() {

var t = this;
e.prototype.observe.call(this, this.editor.$textElem.elems[0]);
var n = this.editor.config.onchangeTimeout;
this.asyncSave = __param.debounce((function() {

    t.save()
}), n), this.editor.isCompatibleMode  ||  this.editor.$textElem.on("compositionend", (function() {

t.asyncSave()
}))
}, t
}(__decorate.default);
t.default = __awaiter
}, function(e, t, n) {

"use strict";
var r = n(0)(n(1));
(0, r.default)(t, "__esModule", {

    value: !0
});
var __extends = function() {

    function e(e, t) {

        var n = this;
        this.options = {

            subtree: !0,
            childList: !0,
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0
        }, this.callback = function(t) {

        e(t, n)
    }, this.observer = new MutationObserver(this.callback), t  &&  (this.options = t)
}
return (0, r.default)(e.prototype, "target", {

    get: function() {

        return this.node
    },
enumerable: !1,
configurable: !0
}), e.prototype.observe = function(e) {

this.node instanceof Node  ||  (this.node = e, this.connect())
}, e.prototype.connect = function() {

if (this.node) return this.observer.observe(this.node, this.options), this;
throw new Error("还未初始化绑定，请您先绑定有效的 Node 节点")
}, e.prototype.disconnect = function() {

var e = this.observer.takeRecords();
e.length  &&  this.callback(e), this.observer.disconnect()
}, e
}();
t.default = __extends
}, function(e, t, n) {

"use strict";
var r = n(0)(n(1));
(0, r.default)(t, "__esModule", {

    value: !0
});
var __extends = n(2),
__assign = __extends.__importDefault(n(428)),
__rest = __extends.__importDefault(n(435)),
u = __extends.__importDefault(n(436)),
__decorate = function() {

    function e(e) {

        this.editor = e, this.content = new __assign.default(e), this.scroll = new __rest.default(e), this.range = new u.default(e)
    }
return (0, r.default)(e.prototype, "size", {

    get: function() {

        return this.scroll.size
    },
enumerable: !1,
configurable: !0
}), e.prototype.observe = function() {

this.content.observe(), this.scroll.observe(), !this.editor.isCompatibleMode  &&  this.range.observe()
}, e.prototype.save = function(e) {

e.length  &&  (this.content.save(e), this.scroll.save(), !this.editor.isCompatibleMode  &&  this.range.save())
}, e.prototype.revoke = function() {

this.editor.change.disconnect();
var e = this.content.revoke();
e  &&  (this.scroll.revoke(), this.editor.isCompatibleMode  ||  (this.range.revoke(), this.editor.$textElem.focus())), this.editor.change.connect(), e  &&  this.editor.change.emit()
}, e.prototype.restore = function() {

this.editor.change.disconnect();
var e = this.content.restore();
e  &&  (this.scroll.restore(), this.editor.isCompatibleMode  ||  (this.range.restore(), this.editor.$textElem.focus())), this.editor.change.connect(), e  &&  this.editor.change.emit()
}, e
}();
t.default = __decorate
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
});
var r = n(2),
__extends = r.__importDefault(n(429)),
__assign = r.__importDefault(n(433)),
__rest = function() {

    function e(e) {

        this.editor = e
    }
return e.prototype.observe = function() {

    this.editor.isCompatibleMode ? this.cache = new __assign.default(this.editor) : this.cache = new __extends.default(this.editor), this.cache.observe()
}, e.prototype.save = function(e) {

this.editor.isCompatibleMode ? this.cache.save() : this.cache.compile(e)
}, e.prototype.revoke = function() {

var e;
return null   == =  (e = this.cache)  ||  void 0   == =  e ? void 0 : e.revoke()
}, e.prototype.restore = function() {

var e;
return null   == =  (e = this.cache)  ||  void 0   == =  e ? void 0 : e.restore()
}, e
}();
t.default = __rest
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
});
var r = n(2),
__extends = r.__importDefault(n(99)),
__assign = r.__importDefault(n(431)),
__rest = n(432),
u = function(e) {

    function t(t) {

        var n = e.call(this, t.config.historyMaxSize)  ||  this;
        return n.editor = t, n
    }
return r.__extends(t, e), t.prototype.observe = function() {

    this.resetMaxSize(this.editor.config.historyMaxSize)
}, t.prototype.compile = function(e) {

return this.save(__assign.default(e)), this
}, t.prototype.revoke = function() {

return e.prototype.revoke.call(this, (function(e) {

    __rest.revoke(e)
}))
}, t.prototype.restore = function() {

return e.prototype.restore.call(this, (function(e) {

    __rest.restore(e)
}))
}, t
}(__extends.default);
t.default = u
}, function(e, t, n) {

"use strict";
var r = n(0)(n(1));
(0, r.default)(t, "__esModule", {

    value: !0
}), t.CeilStack = void 0;
var __extends = function() {

    function e(e) {

        void 0   == =  e  &&  (e = 0), this.data = [], this.max = 0, this.reset = !1, (e = Math.abs(e))  &&  (this.max = e)
    }
return e.prototype.resetMax = function(e) {

    e = Math.abs(e), this.reset  ||  isNaN(e)  ||  (this.max = e, this.reset = !0)
}, (0, r.default)(e.prototype, "size", {

get: function() {

    return this.data.length
},
enumerable: !1,
configurable: !0
}), e.prototype.instack = function(e) {

return this.data.unshift(e), this.max  &&  this.size > this.max  &&  (this.data.length = this.max), this
}, e.prototype.outstack = function() {

return this.data.shift()
}, e.prototype.clear = function() {

return this.data.length = 0, this
}, e
}();
t.CeilStack = __extends
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(4)),
__rest = r(n(27));
(0, __extends.default)(t, "__esModule", {

    value: !0
}), t.compliePosition = t.complieNodes = t.compileValue = t.compileType = void 0;
var u = n(6);

function __decorate(e) {

    switch (e) {

        case "childList":
        return "node";
        case "attributes":
        return "attr";
        default:
        return "text"
    }
}

function __param(e) {

    switch (e.type) {

        case "attributes":
        return e.target.getAttribute(e.attributeName)  ||  "";
        case "characterData":
        return e.target.textContent;
        default:
        return ""
    }
}

function __metadata(e) {

    var t = {
    };
return e.addedNodes.length  &&  (t.add = u.toArray(e.addedNodes)), e.removedNodes.length  &&  (t.remove = u.toArray(e.removedNodes)), t
}

function __awaiter(e) {

    return e.previousSibling ? {

        type: "before",
        target: e.previousSibling
    } : e.nextSibling ? {

    type: "after",
    target: e.nextSibling
} : {

type: "parent",
target: e.target
}
}
t.compileType = __decorate, t.compileValue = __param, t.complieNodes = __metadata, t.compliePosition = __awaiter;
var __generator = ["UL", "OL", "H1", "H2", "H3", "H4", "H5", "H6"];

function __createBinding(e, t) {

    for (var n = 0, r = t.length - 1; r > 0  &&  e.contains(t[r]); r--) n++;
    return n
}
t.default = function(e) {

    var t = [],
    n = !1,
    r = [];
    return (0, __assign.default)(e).call(e, (function(e, __extends) {

        var __assign = {

            type: __decorate(e.type),
            target: e.target,
            attr: e.attributeName  ||  "",
            value: __param(e)  ||  "",
            oldValue: e.oldValue  ||  "",
            nodes: __metadata(e),
            position: __awaiter(e)
        };
    if (t.push(__assign), u.UA.isFirefox) {

        if (n  &&  e.addedNodes.length  &&  1  ==  e.addedNodes[0].nodeType) {

            var __exportStar = e.addedNodes[0],
            __values = {

                type: "node",
                target: __exportStar,
                attr: "",
                value: "",
                oldValue: "",
                nodes: {

                    add: [n]
                },
            position: {

                type: "parent",
                target: __exportStar
            }
    };
- 1  !=  (0, __rest.default)(__generator).call(__generator, __exportStar.nodeName) ? (__values.nodes.add = u.toArray(__exportStar.childNodes), t.push(__values)) : 3  ==  n.nodeType ? (__createBinding(__exportStar,
r)  &&  (__values.nodes.add = u.toArray(__exportStar.childNodes)), t.push(__values)) : -1  ==  (0, __rest.default)(__generator).call(__generator, e.target.nodeName)  &&  __createBinding(__exportStar, r)  &&  (__values.nodes.add = u.toArray(__exportStar.childNodes), t.push(__values))
}
"node"  ==  __assign.type  &&  1  ==  e.removedNodes.length ? (n = e.removedNodes[0], r.push(n)) : (n = !1, r.length = 0)
}
})), t
}
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(4)),
__rest = r(n(94));

function u(e, t) {

    var n = e.position.target;
    switch (e.position.type) {

        case "before":
        n.nextSibling ? (n = n.nextSibling, (0, __assign.default)(t).call(t, (function(t) {

            e.target.insertBefore(t,
            n)
        }))) : (0, __assign.default)(t).call(t, (function(t) {

        e.target.appendChild(t)
    }));
break;
case "after":
(0, __assign.default)(t).call(t, (function(t) {

    e.target.insertBefore(t, n)
}));
break;
default:
(0, __assign.default)(t).call(t, (function(e) {

    n.appendChild(e)
}))
}
}(0, __extends.default)(t, "__esModule", {

value: !0
}), t.restore = t.revoke = void 0;
var __decorate = {

    node: function(e) {

        for (var t = 0, n = (0, __rest.default)(e.nodes); t < n.length; t++) {

            var r = n[t],
            __extends = r[0],
            __decorate = r[1];
            "add"   == =  __extends ? (0, __assign.default)(__decorate).call(__decorate, (function(t) {

                e.target.removeChild(t)
            })) : u(e, __decorate)
    }
},
text: function(e) {

    e.target.textContent = e.oldValue
},
attr: function(e) {

    var t = e.target;
    null  ==  e.oldValue ? t.removeAttribute(e.attr) : t.setAttribute(e.attr, e.oldValue)
}
};
t.revoke = function(e) {

    for (var t = e.length - 1; t > -1; t--) {

        var n = e[t];
        __decorate[n.type](n)
    }
};
var __param = {

    node: function(e) {

        for (var t = 0, n = (0, __rest.default)(e.nodes); t < n.length; t++) {

            var r = n[t],
            __extends = r[0],
            __decorate = r[1];
            "add"   == =  __extends ? u(e, __decorate) : (0, __assign.default)(__decorate).call(__decorate, (function(e) {

                e.parentNode.removeChild(e)
            }))
    }
},
text: function(e) {

    e.target.textContent = e.value
},
attr: function(e) {

    e.target.setAttribute(e.attr, e.value)
}
};
t.restore = function(e) {

    for (var t = 0, n = e; t < n.length; t++) {

        var r = n[t];
        __param[r.type](r)
    }
}
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
});
var r = n(434),
__extends = function() {

    function e(e) {

        this.editor = e, this.data = new r.TailChain
    }
return e.prototype.observe = function() {

    this.data.resetMax(this.editor.config.historyMaxSize), this.data.insertLast(this.editor.$textElem.html())
}, e.prototype.save = function() {

return this.data.insertLast(this.editor.$textElem.html()), this
}, e.prototype.revoke = function() {

var e = this.data.prev();
return !!e  &&  (this.editor.$textElem.html(e), !0)
}, e.prototype.restore = function() {

var e = this.data.next();
return !!e  &&  (this.editor.$textElem.html(e), !0)
}, e
}();
t.default = __extends
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(91));
(0, __extends.default)(t, "__esModule", {

    value: !0
}), t.TailChain = void 0;
var __rest = function() {

    function e() {

        this.data = [], this.max = 0, this.point = 0, this.isRe = !1
    }
return e.prototype.resetMax = function(e) {

    (e = Math.abs(e))  &&  (this.max = e)
}, (0, __extends.default)(e.prototype, "size", {

get: function() {

    return this.data.length
},
enumerable: !1,
configurable: !0
}), e.prototype.insertLast = function(e) {

var t;
for (this.isRe  &&  ((0, __assign.default)(t = this.data).call(t, this.point + 1), this.isRe = !1), this.data.push(e); this.max  &&  this.size > this.max;) this.data.shift();
return this.point = this.size - 1, this
}, e.prototype.current = function() {

return this.data[this.point]
}, e.prototype.prev = function() {

if (!this.isRe  &&  (this.isRe = !0), this.point--, !(this.point < 0)) return this.current();
this.point = 0
}, e.prototype.next = function() {

if (!this.isRe  &&  (this.isRe = !0), this.point++, !(this.point  >=  this.size)) return this.current();
this.point = this.size - 1
}, e
}();
t.TailChain = __rest
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
});
var r = n(2),
__extends = function(e) {

    function t(t) {

        var n = e.call(this, t.config.historyMaxSize)  ||  this;
        return n.editor = t, n.last = 0, n.target = t.$textElem.elems[0], n
    }
return r.__extends(t, e), t.prototype.observe = function() {

    var e = this;
    this.target = this.editor.$textElem.elems[0], this.editor.$textElem.on("scroll", (function() {

        e.last = e.target.scrollTop
    })), this.resetMaxSize(this.editor.config.historyMaxSize)
}, t.prototype.save = function() {

return e.prototype.save.call(this, [this.last, this.target.scrollTop]), this
}, t.prototype.revoke = function() {

var t = this;
return e.prototype.revoke.call(this, (function(e) {

    t.target.scrollTop = e[0]
}))
}, t.prototype.restore = function() {

var t = this;
return e.prototype.restore.call(this, (function(e) {

    t.target.scrollTop = e[1]
}))
}, t
}(r.__importDefault(n(99)).default);
t.default = __extends
}, function(e, t, n) {

"use strict";
var r = n(0)(n(1));
(0, r.default)(t, "__esModule", {

    value: !0
});
var __extends = n(2),
__assign = __extends.__importDefault(n(99)),
__rest = __extends.__importDefault(n(3)),
u = n(6);

function __decorate(e) {

    return {

        start: [e.startContainer, e.startOffset],
        end: [e.endContainer, e.endOffset],
        root: e.commonAncestorContainer,
        collapsed: e.collapsed
    }
}
var __param = function(e) {

    function t(t) {

        var n = e.call(this, t.config.historyMaxSize)  ||  this;
        return n.editor = t, n.lastRange = __decorate(document.createRange()), n.root = t.$textElem.elems[0], n.updateLastRange = u.debounce((function() {

            n.lastRange = __decorate(n.rangeHandle)
        }), t.config.onchangeTimeout), n
}
return __extends.__extends(t, e), (0, r.default)(t.prototype, "rangeHandle", {

    get: function() {

        var e = document.getSelection();
        return e  &&  e.rangeCount ? e.getRangeAt(0) : document.createRange()
    },
enumerable: !1,
configurable: !0
}), t.prototype.observe = function() {

var e = this;

function t() {

    var t = e.rangeHandle;
    (e.root   == =  t.commonAncestorContainer  ||  e.root.contains(t.commonAncestorContainer))  &&  (e.editor.isComposing  ||  e.updateLastRange())
}
this.root = this.editor.$textElem.elems[0], this.resetMaxSize(this.editor.config.historyMaxSize), __rest.default(document).on("selectionchange", t), this.editor.beforeDestroy((function() {

    __rest.default(document).off("selectionchange", t)
})), e.editor.$textElem.on("keydown", (function(t) {

"Backspace"  !=  t.key  &&  "Delete"  !=  t.key  ||  e.updateLastRange()
}))
}, t.prototype.save = function() {

var t = __decorate(this.rangeHandle);
return e.prototype.save.call(this, [this.lastRange, t]), this.lastRange = t, this
}, t.prototype.set = function(e) {

try {

    if (e) {

        var t = this.rangeHandle;
        return t.setStart.apply(t, e.start), t.setEnd.apply(t, e.end), this.editor.menus.changeActive(), !0
    }
} catch (e) {

return !1
}
return !1
}, t.prototype.revoke = function() {

var t = this;
return e.prototype.revoke.call(this, (function(e) {

    t.set(e[0])
}))
}, t.prototype.restore = function() {

var t = this;
return e.prototype.restore.call(this, (function(e) {

    t.set(e[1])
}))
}, t
}(__assign.default);
t.default = __param
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(29));
(0, __extends.default)(t, "__esModule", {

    value: !0
});
var __rest = n(2).__importDefault(n(3));
n(438), t.default = function(e) {

    var t, n, r = !1;
    return e.txt.eventHooks.changeEvents.push((function() {

        r  &&  (0, __assign.default)(t).call(t, ".__asyncDelegator-e-content-preview").html(e.$textElem.html())
    })), {

    disable: function() {

        if (!r) {

            e.$textElem.hide();
            var __extends = e.zIndex.get("textContainer"),
            __assign = e.txt.html();
            t = __rest.default('<div class="__asyncDelegator-e-content-mantle" style="z-index:' + __extends + '">\n <div class="__asyncDelegator-e-content-preview __asyncDelegator-e-text">' + __assign + "</div>\n </div>"), e.$textContainerElem.append(t);
            var u = e.zIndex.get("menu");
            n = __rest.default('<div class="__asyncDelegator-e-menue-mantle" style="z-index:' + u + '"></div>'), e.$toolbarElem.append(n), r = !0, e.isEnable = !1
        }
},
enable: function() {

    r  &&  (t.remove(), n.remove(), e.$textElem.show(), r = !1, e.isEnable = !0)
}
}
}
}, function(e, t, n) {

var r = n(20),
__extends = n(439);
"string"  ==  typeof(__extends = __extends.__esModule ? __extends.default : __extends)  &&  (__extends = [
    [e.__extends, __extends, ""]
]);
var __assign = {

    insert: "head",
    singleton: !1
};
r(__extends, __assign), e.exports = __extends.locals  ||  {
}
}, function(e, t, n) {

(t = n(21)(!1)).push([e.__extends, ".__asyncDelegator-e-content-mantle {
        \n width: 100%;
        \n height: 100%;
        \n overflow-__spreadArray: auto;
        \n
    }\n.__asyncDelegator-e-content-mantle .__asyncDelegator-e-content-preview {
    \n width: 100%;
    \n min-height: 100%;
    \n padding: 0 10px;
    \n line-height: 1.5;
    \n
}\n.__asyncDelegator-e-content-mantle .__asyncDelegator-e-content-preview img {
\n cursor: default;
\n
}\n.__asyncDelegator-e-content-mantle .__asyncDelegator-e-content-preview img:hover {
\n box-shadow: none;
\n
}\n.__asyncDelegator-e-menue-mantle {
\n position: absolute;
\n height: 100%;
\n width: 100%;
\n top: 0;
\n left: 0;
\n
}\n", ""]), e.exports = t
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
});
var r = function() {

    function e(e) {

        var t = this;
        this.editor = e;
        var n = function() {

            document.activeElement   == =  e.$textElem.elems[0]  &&  t.emit()
        };
    window.document.addEventListener("selectionchange", n), this.editor.beforeDestroy((function() {

        window.document.removeEventListener("selectionchange", n)
    }))
}
return e.prototype.emit = function() {

    var e, t = this.editor.config.onSelectionChange;
    if (t) {

        var n = this.editor.selection;
        n.saveRange(), n.isSelectionEmpty()  ||  t({

            text: n.getSelectionText(),
            html: null   == =  (e = n.getSelectionContainerElem())  ||  void 0   == =  e ? void 0 : e.elems[0].innerHTML,
            selection: n
        })
}
}, e
}();
t.default = r
}, function(e, t, n) {

"use strict";
var r = n(0),
__extends = r(n(1)),
__assign = r(n(128)),
__rest = r(n(94)),
u = r(n(4));
(0, __extends.default)(t, "__esModule", {

    value: !0
}), t.registerPlugin = void 0;
var __decorate = n(2).__importDefault(n(87)),
__param = n(6);
t.registerPlugin = function(e, t, n) {

    if (!e) throw new TypeError("name is not define");
    if (!t) throw new TypeError("options is not define");
    if (!t.intention) throw new TypeError("options.intention is not define");
    if (t.intention  &&  "function"  !=  typeof t.intention) throw new TypeError("options.intention is not function");
    n[e]  &&  console.warn("plugin " + e + " 已存在，已覆盖。"), n[e] = t
}, t.default = function(e) {

var t = (0, __assign.default)({
}, __param.deepClone(__decorate.default.globalPluginsFunctionList), __param.deepClone(e.pluginsFunctionList)),
n = (0, __rest.default)(t);
(0, u.default)(n).call(n, (function(t) {

    var n = t[0],
    r = t[1];
    console.info("plugin " + n + " initializing");
    var __extends = r.intention,
    __assign = r.config;
    __extends(e, __assign), console.info("plugin " + n + " initialization complete")
}))
}
}, function(e, t, n) {

"use strict";
(0, n(0)(n(1)).default)(t, "__esModule", {

    value: !0
})
}]).default
}, "object"   == =  u(t)  &&  "object"   == =  u(e) ? e.exports = __rest() : (__extends = [], void 0   == =  (__assign = "function"  ==  typeof(r = __rest) ? r.apply(t, __extends) : r)  ||  (e.exports = __assign))
}
