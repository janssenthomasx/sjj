/**
 * Module: module_661355
 * Original ID: 661355
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(797560)),
s = n(500992),
l = i(n(112588)),
c = n(873707);

function u(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var i = Object.getOwnPropertySymbols(e);
        t  &&  (i = i.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, i)
}
return n
}

function d(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? u(Object(n), !0).forEach((function(t) {

        (0, r.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : u(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
n(772752);
var p = d(d({
}, c.StateEnum), {
}, {

MESSAGE: "MESSAGE"
});
t.default = function() {

    return (0, a.default)((function e() {

        (0, o.default)(this, e), this._msgTimeArr = void 0, this._msgTimeArr = []
    }), [{

        key: "handle",
        value: function(e, t, n) {

            var i = 0;
            e   == =  p.MESSAGE  &&  (i = this.calculateMsgNumber());
            var o = this.contentTemplate(e, {

                description: t,
                msgNumber: i
            });
        this.showNotification(o, n)
    }
}, {

key: "showNotification",
value: function(e, t) {

    s.Notification.destroy();
    var n = "open".concat(Date.now()),
    i = React.createElement("span", {

        onClick: function() {

            s.Notification.close(n), t()
        }
}, React.createElement(s.IconfontView, {

showType: "hs_mian_youjiantou",
customStyle: {

    fontSize: "12px",
    color: "#1c1c1c"
}
}));
s.Notification.open({

    className: "feedbackNotification",
    message: e.title,
    description: e.description,
    btn: i,
    key: n,
    duration: 5,
    closeIcon: React.createElement(s.IconfontView, {

        showType: "hs_xian_guanbi",
        customStyle: {

            color: "#1c1c1c",
            fontSize: "12px"
        }
}),
icon: React.createElement(s.IconfontView, {

    showType: e.iconName,
    customStyle: {

        fontSize: "20px",
        color: "#1c1c1c"
    }
}),
top: 46
})
}
}, {

key: "contentTemplate",
value: function(e, t) {

    var n = t.description,
    i = void 0   == =  n ? "" : n,
    o = t.msgNumber,
    a = void 0   == =  o ? 1 : o;
    return l.default[e]({

        description: i,
        msgNumber: a
    })
}
}, {

key: "calculateMsgNumber",
value: function() {

    var e = Date.now(),
    t = this._msgTimeArr;
    t.push(e);
    var n = t.filter((function(t) {

        return e - t  <=  3e4
    })),
i = n.length;
return this._msgTimeArr = n, i
}
}])
}()
}
