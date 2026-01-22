/**
 * Module: CatalogInput
 * Original ID: 969498
 * Exports: InputTypeEnum, CatalogInput
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.InputTypeEnum = t.CatalogInput = void 0;
var o = a(n(526209)),
i = a(n(186503)),
r = t.InputTypeEnum = {

    Text: "text",
    Number: "number"
};
t.CatalogInput = (0, i.default)({

    propTypes: {

        inputtype: o.default.string,
        className: o.default.string,
        placeholder: o.default.string,
        onhandlekeyup: o.default.func
    },
getDefaultProps: function() {

    return {

        inputtype: r.Text,
        className: "",
        placeholder: "",
        onhandlekeyup: function() {
        }
}
},
getInitialState: function() {

    return {

        value: "",
        isFocus: !1
    }
},
onFocus: function() {

    this.setState({

        isFocus: !0
    })
},
onBlur: function() {

    this.setState({

        isFocus: !1
    })
},
onHandleClick: function(e) {

    e  &&  e.stopPropagation ? e.stopPropagation() : window.event.cancelBubble = !0, e.preventDefault()
},
getValue: function() {

    return this.state.value
},
handleChange: function(e) {

    var t = e.target.value;
    this.props.inputtype   == =  r.Number ? (0   == =  t.length  ||  $.isNumeric(t))  &&  this.setState({

        value: t
    }) : this.setState({

    value: e.target.value
})
},
render: function() {

    var e = this.state.isFocus ? " focus" : "";
    return React.createElement("input", {

        ref: "inputwidget",
        className: "catalogInput " + this.props.className + e,
        type: this.props.inputtype,
        placeholder: this.props.placeholder,
        value: this.state.value,
        onKeyUp: this.props.onhandlekeyup,
        onClick: this.onHandleClick,
        onFocus: this.onFocus,
        onBlur: this.onBlur,
        onChange: this.handleChange
    })
}
})
}
