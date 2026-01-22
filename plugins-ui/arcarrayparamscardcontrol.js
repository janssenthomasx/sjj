/**
 * Module: ArcArrayParamsCardControl
 * Original ID: 117525
 * Exports: ArcArrayParamsCardControl
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ArcArrayParamsCardControl = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = n(665508);
t.ArcArrayParamsCardControl = function() {

    function e() {

        (0, o.default)(this, e)
    }
return (0, a.default)(e, null, [{

        key: "create",
        value: function(e) {

            var t = document.getElementById("arc-array-params-setting-container");
            if (!t) {

                var n = document.getElementById("ui-container");
                (t = document.createElement("div")).setAttribute("id", "arc-array-params-setting-container"), null  ==  n  ||  n.appendChild(t)
            }
        ReactDOM.render(React.createElement(r.ArcArrayParamsCard, {

            data: e
        }), t)
}
}, {

key: "update",
value: function(t) {

    e.create(t)
}
}, {

key: "destroy",
value: function() {

    var e, t = document.getElementById("arc-array-params-setting-container");
    t  &&  (ReactDOM.unmountComponentAtNode(t), null  ==  t  ||  null   == =  (e = t.parentNode)  ||  void 0   == =  e  ||  e.removeChild(t))
}
}])
}()
}
