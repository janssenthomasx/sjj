/**
 * Module: module_729542
 * Original ID: 729542
 */

(e, t, a) => {

    "use strict";
    var n = a(283673),
    r = a(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = n(a(684190)),
i = n(a(999944)),
l = n(a(126007)),
c = n(a(474653)),
s = n(a(690294)),
u = function(e, t) {

    if ("function"  ==  typeof WeakMap) var a = new WeakMap,
    n = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  r(e)  &&  "function"  !=  typeof e) return l;
    if (o = t ? n : a) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var c in e) "default"  ! ==   c  &&  {
}.hasOwnProperty.call(e, c)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, c))  &&  (i.get  ||  i.set) ? o(l, c, i) : l[c] = e[c]);
return l
}(e, t)
}(a(304883));
a(21922);
var d = n(a(959342));

function p(e, t, a) {

    return t = (0, c.default)(t),
    (0, l.default)(e, f() ? Reflect.construct(t, a  ||  [], (0, c.default)(e).constructor) : t.apply(e, a))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}
var m = function(e) {

    function t(e) {

        var a;
        return (0, o.default)(this, t),
        (a = p(this, t, [e]))._selectIdx = void 0,
        a._items = void 0,
        a._itemInstanceArr = void 0,
        a._initItems = function() {

            a._items = [];
            var e = a.props.picInfoList,
            t = e.length;
            a._itemInstanceArr = new Array(t);
            for (var n = 0; n < t; ++n) a._items.push(u.default.createElement(d.default, {

                key: n,
                ref: a._onRefFunc,
                picInfo: e[n],
                initialSelected: a._selectIdx   == =  n,
                clickNotify: a._onItemClick,
                userData: {

                    itemIdx: n
                }
        }))
},
a._destroyItems = function() {

    a._items = null,
    a._itemInstanceArr = null
},
a._onRefFunc = function(e) {

    e  &&  (a._itemInstanceArr[e.props.userData.itemIdx] = e)
},
a._onItemClick = function(e) {

    var t = e.itemIdx;
    t  ! ==   a._selectIdx  &&  (a._itemInstanceArr[t].setSelectState_(!0), -1  ! ==   a._selectIdx  &&  a._itemInstanceArr[a._selectIdx].setSelectState_(!1), a._selectIdx = t, a.props.selectChangeNotify  &&  a.props.selectChangeNotify(a.props.picInfoList[t]))
},
a
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "UNSAFE_componentWillMount",
        value: function() {

            this._selectIdx = -1, this._initItems()
        }
}, {

key: "componentDidMount",
value: function() {

    $(this.refs.listContainer).perfectScrollbar({

        suppressScrollX: !0
    })
}
}, {

key: "componentDidUpdate",
value: function(e, t) {

    $(this.refs.listContainer).perfectScrollbar("update")
}
}, {

key: "componentWillUnmount",
value: function() {

    $(this.refs.listContainer).perfectScrollbar("destroy"), this._destroyItems()
}
}, {

key: "render",
value: function() {

    return u.default.createElement("div", {

        className: "pictureListContainer",
        ref: "listContainer"
    }, this._items)
}
}])
}(u.Component);
t.default = m
}
