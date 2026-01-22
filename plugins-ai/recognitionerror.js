/**
 * Module: ReCognitionError
 * Original ID: 636120
 * Exports: ReCognitionError
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ReCognitionError = void 0;
var o = a(n(304883)),
i = n(500992);
n(663583);
t.ReCognitionError = function(e) {

    return o.default.createElement("div", {

        className: "aigc-image-search-page-error"
    }, o.default.createElement("div", {

    className: "error-text-container"
}, o.default.createElement(i.Icons, {

className: "error-icon",
type: "hs_shuxingmianban_xiangqing_jingshi"
}), o.default.createElement("div", {

className: "error-text"
}, ResourceManager.getString("inspiration_image_search_recognize_failed"))), o.default.createElement(i.Button, {

className: "retry-button",
onClick: e.onRetry
}, ResourceManager.getString("inspiration_image_search_retry")))
}
}
