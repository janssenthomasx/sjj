/**
 * Module: module_value
 * Original ID: value
 */

function() {

    var e = g(this.props),
    t = this.props,
    r = {

        onMouseEnter: t.onMouseEnter,
        onMouseOver: t.onMouseOver,
        onMouseLeave: t.onMouseLeave
    };
return s.default.createElement("div", (0, n.default)({

    ref: this.handleRef,
    className: "slick-track",
    style: this.props.trackStyle
}, r), e)
}
