/**
 * Module: module_212807
 * Original ID: 212807
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.callModal = i,
t.callModelChange = function(e) {

    return i(e).then((function(t) {

        var n, o;
        if ("ok"   == =  t.state) n = null  ==  e  ||  null   == =  (o = e.onOk)  ||  void 0   == =  o ? void 0 : o.call(e);
        else if ("cancel"   == =  t.state) {

            var i;
            n = null  ==  e  ||  null   == =  (i = e.onCancel)  ||  void 0   == =  i ? void 0 : i.call(e)
        }
    return n instanceof Promise ? n.then((function() {

        return t
    })) : (a.Modal.close(t.key), t)
}))
};
var a = n(500992),
o = n(325289);

function i(e) {

    return new Promise((function(t) {

        var n, i = (0, o.uuid)();
        a.Modal.basic({

            key: i,
            title: e.title,
            content: e.content,
            hideOkButton: !e.okButtonContent,
            hideCancelButton: !e.cancelButtonContent,
            okButtonContent: e.okButtonContent,
            cancelButtonContent: e.cancelButtonContent,
            closable: null  ! ==   (n = e.closable)  &&  void 0  ! ==   n  &&  n,
            closeByOkButton: !1,
            closeByCancelButton: !1,
            enableCheckbox: !1,
            onOk: function() {

                t({

                    key: i,
                    state: "ok"
                })
        },
    onCancel: function() {

        t({

            key: i,
            state: "cancel"
        })
}
})
}))
}
}
