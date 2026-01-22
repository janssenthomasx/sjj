/**
 * Module: EditGroupPanel
 * Original ID: 733670
 * Exports: EditGroupPanel
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.EditGroupPanel = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(690294));
n(244632);
var u = a(n(339304)),
c = n(900616),
d = n(500992);

function p(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return f(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? f(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var a = 0,
r = function() {
};
return {

    s: r,
    n: function() {

        return a  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[a++]
    }
},
e: function(e) {

    throw e
},
f: r
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var o,
i = !0,
s = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return i = e.done,
    e
},
e: function(e) {

    s = !0,
    o = e
},
f: function() {

    try {

        i  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (s) throw o
}
}
}
}

function f(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}

function g(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}
t.EditGroupPanel = function(e) {

    function t(e) {

        var n;
        return (0, r.default)(this, t),
        (n = g(this, t, [e]))._nameRef = void 0,
        n._uploader = void 0,
        n._nameRef = React.createRef(),
        n.state = {

            pictureMaskEnum: "none",
            picUrl: n.props.meta.thumbnail,
            currentNameLength: n._computedNameLength(n.props.meta.name)  ||  0,
            nameLengthMessage: ResourceManager.getString("plugin_mygroup_defaultTitle_tips"),
            checkName: !0,
            disableBtn: !1
        },
    n._uploader = new u.default,
    n
}
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "_computedNameLength",
        value: function(e) {

            var t, n = 0,
            a = p(e);
            try {

                for (a.s(); !(t = a.n()).done;) {

                    var r = t.value;
                    r.charCodeAt(0) > 127  ||  94   == =  r.charCodeAt(0) ? n  +=  2 : n++
                }
        } catch (e) {

        a.e(e)
    } finally {

    a.f()
}
return n
}
}, {

key: "_splitName",
value: function(e) {

    var t, n = 0,
    a = "",
    r = p(e);
    try {

        for (r.s(); !(t = r.n()).done;) {

            var o = t.value;
            if (a  +=  o, o.charCodeAt(0) > 127  ||  94   == =  o.charCodeAt(0) ? n  +=  2 : n++, n  >=  20) break
        }
} catch (e) {

r.e(e)
} finally {

r.f()
}
return a
}
}, {

key: "componentDidMount",
value: function() {

    var e = this;
    if (this.props.imgData) {

        var t = this.props.imgData;
        this.setState({

            pictureMaskEnum: "loading"
        }), HSApp.Io.Request.Design.uploadFile(t, {

        resType: "model"
    }).then((function(t) {

    t  &&  (e.props.meta.thumbnail = t, e.setState({

        picUrl: t,
        pictureMaskEnum: "none"
    }))
})).catch((function(t) {

e.setState({

    pictureMaskEnum: "error"
})
}))
}
}
}, {

key: "_onBtnSaveClick",
value: function() {

    if (this._onNameChanged(), this.props.onSave  &&  !1   == =  this.state.disableBtn) {

        var e = {

            id: this.props.meta.id,
            name: this._splitName(this._nameRef.current.value),
            images: [this.state.picUrl],
            thumbnail: this.state.picUrl
        };
    this.props.onSave(e)
}
}
}, {

key: "_uploadImageFile",
value: function() {

    var e = this;
    this._uploader.uploadPicture((function() {

        return e.setState({

            pictureMaskEnum: "loading"
        })
})).then((function(t) {

t  &&  e.setState({

    picUrl: t,
    pictureMaskEnum: "none"
})
})).catch((function(t) {

e.setState({

    pictureMaskEnum: "error"
})
}))
}
}, {

key: "_onNameChanged",
value: function() {

    var e = this._nameRef.current;
    if (e) {

        var t = this._computedNameLength(e.value),
        n = /^\s+|\s+$/.test(e.value);
        this.setState({

            currentNameLength: t,
            checkName: t < 21  &&  t > 0  &&  !n,
            disableBtn: t < 1  ||  n
        }), this._onTitleTipsChanged(t, n)
}
}
}, {

key: "_onTitleTipsChanged",
value: function(e, t) {

    t ? this.setState({

        nameLengthMessage: ResourceManager.getString("save_title_error_space_tips")
    }) : e < 1 ? this.setState({

    nameLengthMessage: ResourceManager.getString("plugin_mygroup_title_error_less_tips")
}) : e > 20 ? this.setState({

nameLengthMessage: ResourceManager.getString("plugin_mygroup_title_error_more_tips")
}) : this.setState({

nameLengthMessage: ResourceManager.getString("plugin_mygroup_defaultTitle_tips")
})
}
}, {

key: "_renderPictureMask",
value: function() {

    var e = this;
    if ("none"  ! ==   this.state.pictureMaskEnum) {

        return React.createElement("div", {

            className: "maskBkg"
        }, function() {

        switch (e.state.pictureMaskEnum) {

            case "loading":
            return React.createElement(d.IconfontView, {

                showType: "hs_zhanshi_jiazai",
                customClass: "loadingMaskSymbol",
                customStyle: {

                    color: "#ffffff",
                    fontSize: "25px"
                }
        });
    case "error":
    return React.createElement(d.IconfontView, {

        showType: "hs_zhanshi_shibai",
        customClass: "errorMaskSymbol",
        customStyle: {

            color: "#EB5D46",
            fontSize: "25px"
        }
});
case "hover":
return React.createElement(d.IconfontView, {

    showType: "replace",
    customClass: "errorMaskSymbol",
    customStyle: {

        color: "#ffffff",
        fontSize: "25px"
    }
});
default:
return
}
}())
}
}
}, {

key: "render",
value: function() {

    var e = this;
    return React.createElement("div", {

        className: "designform"
    }, React.createElement("div", {

    className: "mainfields"
}, React.createElement("div", {

className: "form-title form-row"
}, React.createElement("label", {

className: "form-label"
}, React.createElement("span", {

className: "label-required"
}, "*"), ResourceManager.getString("save_defaultTitle")), React.createElement("div", {

className: "form-row-content "
}, React.createElement("input", {

onBlur: function() {

    return e._onNameChanged()
},
onChange: function() {

    return e._onNameChanged()
},
placeholder: ResourceManager.getString("save_defaultTitle_placeholder"),
className: this.state.checkName ? "form-title-input" : "form-title-input error",
type: "text",
ref: this._nameRef,
name: "name",
defaultValue: this.props.meta.name,
autoComplete: "off"
}), React.createElement("div", {

className: this.state.checkName ? "design-name-length" : "design-name-length error-hints"
}, React.createElement("span", null, this.state.nameLengthMessage), React.createElement("span", null, this.state.currentNameLength, "/20")))), React.createElement("div", {

className: "form-upload form-row"
}, React.createElement("label", {

className: "form-label"
}, ResourceManager.getString("plugin_mygroup_upload_image_title")), React.createElement("div", {

className: "form-row-content"
}, React.createElement("div", {

className: "upload-zone",
onClick: function() {

    return e._uploadImageFile()
},
onMouseEnter: function() {

    return "none"   == =  e.state.pictureMaskEnum  &&  e.setState({

        pictureMaskEnum: "hover"
    })
},
onMouseLeave: function() {

    return "hover"   == =  e.state.pictureMaskEnum  &&  e.setState({

        pictureMaskEnum: "none"
    })
}
}, React.createElement("div", {

className: "hs-pictureView pictureView"
}, this.state.picUrl ? React.createElement("img", {

className: "img",
src: this.state.picUrl
}) : React.createElement("div", {

className: "upload-placeholder"
}, React.createElement(c.PlusOutlined, null)), this._renderPictureMask())), React.createElement("div", {

className: "upload-actions"
}, React.createElement("div", {

className: "upload-tips"
}, ResourceManager.getString("plugin_mygroup_image_format_tip")), React.createElement("a", {

className: this.state.picUrl   == =  this.props.meta.thumbnail ? "restore disabled" : "restore",
onClick: function() {

    e.setState({

        picUrl: e.props.meta.thumbnail
    })
}
}, ResourceManager.getString("plugin_mygroup_restore_thumbnail")))))), React.createElement("div", {

className: "actionbuttons"
}, React.createElement("div", {

onClick: function() {

    return e.props.onCancel()
},
ref: "cancelbutton",
className: "cancel-design"
}, ResourceManager.getString("cancel")), React.createElement("div", {

onClick: function() {

    return e._onBtnSaveClick()
},
ref: "savebutton",
className: this.state.disableBtn ? "save-design disabled" : "save-design"
}, ResourceManager.getString("save_save"))))
}
}])
}(React.Component)
}
