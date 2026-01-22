/**
 * Module: module_641389
 * Original ID: 641389
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(526209)),
o = i(n(186503)),
r = i(n(623364)),
l = i(n(86830));
n(322462);
var s = (0, o.default)({

    propTypes: {

        steps: a.default.array,
        keytype: a.default.string,
        baseurl: a.default.string
    },
getDefaultProps: function() {

    return {
    }
},
getInitialState: function() {

    return {

        currentIndex: 0
    }
},
componentDidMount: function() {

    this.updatePosition()
},
componentDidUpdate: function() {

    this.updatePosition()
},
componentWillUnmount: function() {
},
updatePosition: function() {

    var e = this.computedTargetSize();
    if (!e) return null;
    var t = {

        width: $(ReactDOM.findDOMNode(this.refs.cardviewer)).outerWidth(),
        height: $(ReactDOM.findDOMNode(this.refs.cardviewer)).outerHeight()
    },
n = r.default.getTargetPoint({

    width: e.width,
    height: e.height,
    top: e.top,
    left: e.left,
    right: e.right,
    bottom: e.bottom
}, t);
this.refs.cardviewer.setState({

    position: n
})
},
actioncall: function(e) {

    var t = isNaN(parseInt(e, 10)) ? this.state.currentIndex + 1 : e;
    this.updatePosition(), t < this.itemNum ? (this.setState({

        currentIndex: t
    }), $(this.refs.cardviewer.refs.scrollbar).scrollTop(0)) : this.refs.cardviewer.close()
},
computedTargetSize: function() {

    var e = this.props.steps[this.state.currentIndex].target,
    t = [];
    if ("string"  ==  typeof e) {

        t = [];
        for (var n = document.querySelectorAll(e), i = 0, a = n.length; i < a; i++) {

            var o = n.item(i);
            null  ! ==   o.offsetParent  &&  t.push(o)
        }
} else t = Array.isArray(e) ? e : [e];
for (var l, s = {
}, c = [], u = (i = 0, t.length); i < u; i++) {

var d = t[i];
s = r.default.getOffset(d);
var p = d.currentStyle  ||  window.getComputedStyle(d);
c.push({

    width: d.offsetWidth,
    height: d.offsetHeight,
    top: s.top < 0 ? 0 : s.top,
    left: s.left < 0 ? 0 : s.left,
    style: {

        marginTop: parseInt(p.marginTop, 10)  ||  0,
        marginLeft: parseInt(p.marginLeft, 10)  ||  0,
        marginBottom: parseInt(p.marginBottom, 10)  ||  0,
        marginRight: parseInt(p.marginRight, 10)  ||  0
    }
})
}
return (l = c.length > 1 ? c.reduce((function(e, t) {

    return e.top   == =  t.top ? {

        height: e.height,
        width: e.width + t.width + e.style.marginRight + t.style.marginLeft,
        top: e.top,
        left: e.left > t.left ? t.left : e.left
    } : e.left   == =  t.left ? {

    height: e.height + t.height + e.style.marginTop + t.style.marginBottom,
    width: e.width,
    top: e.top > t.top ? t.top : e.top,
    left: e.left
} : e
})) : c[0]) ? {

width: l.width,
height: l.height,
top: l.top,
left: l.left,
bottom: $(window).height() - l.top - l.height,
right: $(window).width() - l.left - l.width
} : null
},
render: function() {

    var e = this.props.steps,
    t = "";
    this.itemNum = e.length;
    var n = e[this.state.currentIndex],
    i = this.computedTargetSize();
    if (!i) return null;
    var a = {

        width: i.width,
        height: i.height
    },
o = {

    width: i.width,
    height: i.height,
    borderTopWidth: i.top,
    borderRightWidth: i.right,
    borderBottomWidth: i.bottom,
    borderLeftWidth: i.left
},
r = React.createElement(l.default, {

    ref: "cardviewer",
    viewertitle: n.title,
    skipmsg: n.skip,
    btntext: n.btntext,
    keytype: this.props.keytype,
    actioncall: this.actioncall,
    contents: n.contents,
    baseurl: this.props.baseurl
});
if (e  &&  e.length) {

    for (var s = [], c = 0, u = e.length; c < u; c++) {

        var d = "";
        this.state.currentIndex   == =  c  &&  (d = "actived"), s.push(React.createElement("li", {

            key: c,
            onClick: this.actioncall.bind(null, c),
            className: "pageitem "
        }, React.createElement("a", {

        className: "pageinationitem " + d
    }, " ")))
}
t = React.createElement("ul", {

    className: "paginationlist"
}, s)
}
return React.createElement("div", {

    className: "workflowviewer"
}, React.createElement("div", {

className: "overlayer",
style: o
}, React.createElement("div", {

className: "targetctn highlightcontainer",
style: a
})), React.createElement("div", {

className: "paginationgroup hidden"
}, t), React.createElement("div", {

ref: "cardcontainer",
className: "cardcontainer"
}, r))
}
});
t.default = s
}
