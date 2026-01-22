/**
 * Module: module_855901
 * Original ID: 855901
 */

(e, t) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.unescape = void 0;
var n = /&(?:amp|#38|lt|#60|gt|#62|apos|#39|quot|#34|nbsp|#160|copy|#169|reg|#174|hellip|#8230|#x2F|#47);
/g,
r = {

    "&amp;
    ": "&",
    "&#38;
    ": "&",
    "&lt;
    ": "<",
    "&#60;
    ": "<",
    "&gt;
    ": ">",
    "&#62;
    ": ">",
    "&apos;
    ": "'",
    "&#39;
    ": "'",
    "&quot;
    ": '"',
    "&#34;
    ": '"',
    "&nbsp;
    ": " ",
    "&#160;
    ": " ",
    "&copy;
    ": "©",
    "&#169;
    ": "©",
    "&reg;
    ": "®",
    "&#174;
    ": "®",
    "&hellip;
    ": "…",
    "&#8230;
    ": "…",
    "&#x2F;
    ": "/",
    "&#47;
    ": "/"
},
a = function(e) {

    return r[e]
};
t.unescape = function(e) {

    return e.replace(n, a)
}
}
