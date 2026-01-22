/**
 * Module: module_295544
 * Original ID: 295544
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.clearLockState = function(e) {

    return r(NWTK.mtop.CollaborateEdit.lockState({

        data: e
    }))
},
t.isCollaborateEditDesign = function(e) {

    return s.apply(this, arguments)
},
t.lockState = function(e) {

    return r(NWTK.mtop.CollaborateEdit.lockState({

        data: e
    }))
};
var o = a(n(796219)),
i = a(n(751224));

function r(e) {

    return e.then((function(e) {

        return l(e)
    }))
}

function l(e) {

    var t;
    return e  &&  e.ret  &&  e.ret[0].includes("SUCCESS") ? null  !=  e  &&  e.data  &&  "result" in (null  ==  e ? void 0 : e.data) ? Promise.resolve(null  ==  e  ||  null   == =  (t = e.data)  ||  void 0   == =  t ? void 0 : t.result) : Promise.resolve(null  ==  e ? void 0 : e.data) : Promise.reject(e)
}

function s() {

    return (s = (0, i.default)(o.default.mark((function e(t) {

        var n;
        return o.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return e.next = 1, NWTK.mtop.CollaborateEdit.isCollaborateEditDesign({

                    data: {

                        designId: t
                    }
            });
        case 1:
        if (!0  ! ==   (null  ==  (n = e.sent) ? void 0 : n.mockApi)) {

            e.next = 2;
            break
        }
    return e.abrupt("return", {

        designId: t,
        collaborate: !1
    });
case 2:
return e.abrupt("return", l(n));
case 3:
case "end":
return e.stop()
}
}), e)
})))).apply(this, arguments)
}
}
