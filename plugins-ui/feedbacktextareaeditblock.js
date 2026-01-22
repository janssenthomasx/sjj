/**
 * Module: FeedbackTextareaEditBlock
 * Original ID: 559340
 * Exports: FeedbackTextareaEditBlock
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FeedbackTextareaEditBlock = void 0;
var a = i(n(796219)),
r = i(n(751224)),
s = i(n(684190)),
l = i(n(999944)),
c = i(n(126007)),
u = i(n(474653)),
d = i(n(690294)),
p = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    i = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var a,
        r,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  o(e)  &&  "function"  !=  typeof e) return s;
    if (a = t ? i : n) {

        if (a.has(e)) return a.get(e);
        a.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((r = (a = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (r.get  ||  r.set) ? a(s, l, r) : s[l] = e[l]);
return s
}(e, t)
}(n(304883)),
h = i(n(912913)),
f = n(746531);
n(327542);
var g = n(359464),
m = n(941681),
v = n(422422);

function y(e, t, n) {

    return t = (0, u.default)(t),
    (0, c.default)(e, b() ? Reflect.construct(t, n  ||  [], (0, u.default)(e).constructor) : t.apply(e, n))
}

function b() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (b = function() {

    return !!e
})()
}
t.FeedbackTextareaEditBlock = function(e) {

    function t(e) {

        var n;
        (0, s.default)(this, t),
        (n = y(this, t, [e])).editorRef = void 0,
        n.handleImg = function() {

            var e = (0, r.default)(a.default.mark((function e(t, n) {

                return a.default.wrap((function(e) {

                    for (;;) switch (e.prev = e.next) {

                        case 0:
                        return e.next = 1, (0, v.uploadFileToS3)(t).then((function(e) {

                            n(e)
                        })).catch((function() {

                        LiveHint.show("图片粘贴失败", 3e3)
                    }));
                case 1:
                case "end":
                return e.stop()
            }
    }), e)
})));
return function(t, n) {

    return e.apply(this, arguments)
}
}(),
n.bindEvents = function() {

    var e,
    t = null   == =  (e = n.editorRef.current)  ||  void 0   == =  e ? void 0 : e.editor,
    i = null  ==  t ? void 0 : t.$textContainerElem.elems[0],
    o = n.props.data;
    null  ==  o  ||  !o.content  ||  null  !=  t  &&  t.txt.text()  ||  null  ==  t  ||  t.txt.append(null  ==  o ? void 0 : o.content),
    i  &&  (i.onpaste = function() {

        var e = (0, r.default)(a.default.mark((function e(i) {

            var o, r, s, l, c;
            return a.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    if (i.stopPropagation(), (o = i.clipboardData)  &&  o.files.length > 0)
                    for (r = o.files, s = 0; s < r.length; s++) "image/png"   == =  (l = r[s]).type  &&  (c = function(e) {

                        var i;
                        t.txt.append('<img src="'.concat(e, '"/>')), n.keepLastIndex(null  ==  t  ||  null   == =  (i = t.$textElem)  ||  void 0   == =  i ? void 0 : i.elems[0]);
                        var o = n.state.imgList;
                        o.push(e), n.setState({

                            imgList: o
                        })
                }, n.handleImg(l, c));
            case 1:
            case "end":
            return e.stop()
        }
}), e)
})));
return function(t) {

    return e.apply(this, arguments)
}
}(), i.onkeydown = function(e) {

e.stopPropagation()
}, i.onkeypress = function(e) {

e.stopPropagation();
var t = n.state.value,
i = n.props.maxLen;
t.length  >=  i  &&  e.preventDefault()
})
},
n.offEvents = function() {

    if (n.editorRef.current) {

        var e = n.editorRef.current.editor,
        t = null  ==  e ? void 0 : e.$textContainerElem.elems[0];
        t  &&  (t.onpaste = null, t.onkeydown = null, t.onkeypress = null)
    }
};
var i = e.data;
return n.state = {

    value: (null  ==  i ? void 0 : i.content)  ||  "",
    absoluteValue: (null  ==  i ? void 0 : i.content)  ||  "",
    textLen: 0,
    imgList: []
},
n.editorRef = (0, p.createRef)(),
n
}
return (0, d.default)(t, e),
(0, l.default)(t, [{

        key: "componentDidMount",
        value: function() {

            this.bindEvents()
        }
}, {

key: "componentWillUnmount",
value: function() {

    this.offEvents()
}
}, {

key: "getValue",
value: function() {

    var e = this.props.name,
    t = {
    };
return t[e] = this.state.absoluteValue, this.state.imgList.length > 0  &&  (t["extraData.image"] = this.state.imgList, t[e]  ||  (t[e] = ResourceManager.getString("plugin_feedback_has_no_desc"))), t
}
}, {

key: "dataExtend",
value: function() {

    return !0
}
}, {

key: "isEmpty",
value: function() {

    var e = this.getValue(),
    t = !1;
    return Object.keys(e).forEach((function(n) {

        var i = e[n];
        ("string"  ==  typeof i  &&  i.length > 0  ||  i instanceof Array  &&  i.length > 0)  &&  (t = !0)
    })), !!this.props.required  &&  !t
}
}, {

key: "keepLastIndex",
value: function(e) {

    if (e  &&  window.getSelection) {

        e.focus();
        var t = window.getSelection();
        null  ==  t  ||  t.selectAllChildren(e), null  ==  t  ||  t.collapseToEnd()
    }
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props,
    n = t.label,
    i = t.required,
    o = t.maxLen,
    a = this.state,
    r = a.textLen,
    s = a.imgList,
    l = ResourceManager.getString("plugin_feedback_placeholder_support_txt_and_img"),
    c = "feedback-textarea-edit";
    return p.default.createElement(f.FeedbackBlockWrapper, null, p.default.createElement("div", {

        className: "feedback-textarea-edit-block ".concat(this.context)
    }, p.default.createElement(g.FeedbackBlockLabel, {

    label: n,
    required: i
}, p.default.createElement("span", {

className: "textareedit-limit"
}, p.default.createElement("span", {

className: r > o - 1 ? "textareedit-limit-red" : ""
}, r), p.default.createElement("span", null, "/", o))), p.default.createElement(h.default, {

className: s.length > 0 ? c + " feedback-textarea-edit-large" : c,
ref: this.editorRef,
onChange: function() {

    var t, n = null   == =  (t = e.editorRef.current)  ||  void 0   == =  t ? void 0 : t.editor;
    if (n) {

        var i, o = (null   == =  (i = n.$textElem)  ||  void 0   == =  i  ||  null   == =  (i = i.elems)  ||  void 0   == =  i  ||  null   == =  (i = i[0])  ||  void 0   == =  i ? void 0 : i.innerText)  ||  n.txt.text(),
        a = o.replace(/&nbsp;
        |\s*/g, ""),
        r = n.txt.html()  ||  "",
        s = e.state.imgList.filter((function(e) {

            return r.includes(e)
        }));
    a.length > 300  &&  (o = a = a.slice(0, 300), n.txt.text(a)), e.setState({

        value: a,
        absoluteValue: o,
        textLen: a.length,
        imgList: s
    })
}
},
config: {

    height: 80,
    menus: [],
    pasteFilterStyle: !0,
    pasteIgnoreImg: !1,
    showFullScreen: !1,
    uploadImgShowBase64: !0,
    placeholder: l,
    zIndex: 0
}
})))
}
}])
}(m.FeedbackBlock)
}
