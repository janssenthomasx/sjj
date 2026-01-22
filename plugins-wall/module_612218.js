/**
 * Module: module_612218
 * Original ID: 612218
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
r = i(n(623364));
n(86657);
var l = i(n(821468)),
s = i(n(890620)),
c = n(967235),
u = n(655291),
d = (0, o.default)({

    propTypes: {

        viewertitle: a.default.string,
        contents: a.default.array,
        position: a.default.object,
        skipmsg: a.default.string,
        btntext: a.default.string,
        actioncall: a.default.func,
        keytype: a.default.string,
        isfixedheight: a.default.bool,
        baseurl: a.default.string
    },
getDefaultProps: function() {

    return {

        skipmsg: ""
    }
},
getInitialState: function() {

    return {

        position: this.props.position  ||  {

            x: 0,
            y: 0
        },
    buttonText: this.props.btntext,
    buttonAction: this.props.actioncall,
    hover: !1
}
},
_onMouseEnter: function(e) {

    this.setState({

        hover: !0
    })
},
_onMouseLeave: function() {

    this.state.hover  &&  this.setState({

        hover: !1
    })
},
componentDidMount: function() {

    this.pageNum = 0, ResourceManager.injectSVGImage(".videoplaybtn")
},
componentDidUpdate: function() {

    ResourceManager.injectSVGImage(".videoplaybtn")
},
componentWillUnmount: function() {

    this.pageNum = 0, this.total = 0
},
skipAction: function() {

    r.default.signalSkipBtnClicked.dispatch({

        key: this.props.keytype
    }), this.animationHide()
},
close: function() {

    this.props.keytype  ! ==   hsw.plugin.userguide.cardTypeEnum.workflow ? this._close() : this.animationHide()
},
_close: function() {

    try {

        ReactDOM.unmountComponentAtNode(document.querySelector(".guidecontainer"))
    } catch (e) {
}
},
animationHide: function() {

    var e = $('[data-toolbar-path="toolBar_help"]:visible').offset();
    if (e) {

        var t = {

            left: e.left + 5,
            top: e.top + 5,
            width: 0,
            height: 0
        };
    this.props.keytype  ! ==   hsw.plugin.userguide.cardTypeEnum.workflow  &&  (t = {

        left: e.left + 5,
        top: e.top + 5,
        width: 0,
        height: 0
    }, $(this.refs.mount).css({

    left: $(this.refs.mount).offset().left,
    top: $(this.refs.mount).offset().top
}))
}
$(this.refs.mount).animate(t, 800, function() {

    this._close()
}.bind(this))
},
goToPage: function(e) {

    if (isNaN(parseInt(e, 10))) return !1;
    this.pageNum = e, (this.pageNum  >=  this.total  ||  this.pageNum < 0)  &&  (this.pageNum = 0);
    var t = $(ReactDOM.findDOMNode(this.refs.guidecontens));
    t.find(".pageitem").addClass("hidden"), t.find(".pageitem").eq(e).removeClass("hidden");
    var n = $(ReactDOM.findDOMNode(this.refs.pagination));
    n.find(".paginationitem").removeClass("actived"), n.find(".paginationitem").eq(e).addClass("actived"), e   == =  this.total - 1 ? this.setState({

        buttonText: this.props.btntext,
        buttonAction: this.props.actioncall
    }) : this.setState({

    buttonText: ResourceManager.getString("userguide_next"),
    buttonAction: this.goNextPage
})
},
goPrevPage: function() {

    if (isNaN(parseInt(this.pageNum, 10))) return !1;
    var e = this.pageNum - 1;
    e < 0  &&  (e = this.total - 1), this.goToPage(e)
},
goNextPage: function() {

    if (isNaN(parseInt(this.pageNum, 10))) return !1;
    var e = this.pageNum + 1;
    e  >=  this.total  &&  (e = 0), this.goToPage(e)
},
playVideo: function(e) {

    var t = document.querySelector(".video-" + e + " video");
    return t.onended = function(t) {

        $(this.refs["playbtton" + e]).show()
    }.bind(this), t.onplay = function() {

    $(this.refs["playbtton" + e]).hide()
}.bind(this), t.paused ? (t.play(), $(this.refs["playbtton" + e]).hide()) : (t.pause(), $(this.refs["playbtton" + e]).show()), !1
},
breakLine: function(e) {

    var t = /(<br \/>)/g;
    return e.split(t).map((function(e) {

        return e.match(t) ? React.createElement("br") : e
    }))
},
isFullUrl: function(e) {

    return e.indexOf("http://") > -1  ||  e.indexOf("https://") > -1
},
render: function() {

    var e = this.pageNum  ||  0,
    t = this.props.viewertitle,
    n = this.props.contents,
    i = (this.props.skipmsg, this.props.keytype   == =  hsw.plugin.userguide.cardTypeEnum.workflow ? this.props.btntext : this.state.buttonText, this.state.buttonAction, this.state.position),
    a = this.props.isfixedheight ? " fixedheight" : "",
    o = i,
    r = [],
    d = [],
    p = "",
    g = " hidden";
    if (n  &&  n.length) {

        var h = n[0],
        f = [];
        h.image  &&  Array.isArray(h.image)  &&  (this.total = h.image.length, h.image.forEach(function(t, n) {

            e   == =  n ? (p = " actived", g = "") : (p = "", g = " hidden");
            var i = this.isFullUrl(t) ? t : this.props.baseurl + t;
            f.push(React.createElement("div", {

                key: "imgs-" + n,
                className: "pageitem imgctn" + g
            }, React.createElement("img", {

            src: i,
            className: "pimg"
        })))
}.bind(this))), h.video  &&  Array.isArray(h.video)  &&  (this.total = h.video.length, h.video.forEach(function(t, n) {

e   == =  n ? (p = " actived", g = "") : (p = "", g = " hidden");
var i = this.isFullUrl(t) ? t : this.props.baseurl + t;
f.push(React.createElement("div", {

    key: "video-" + n,
    className: "pageitem videoctn video-" + n + g
}, React.createElement("video", {

width: "auto",
height: "auto",
poster: c,
preload: "auto",
className: "pvideo",
onClick: this.playVideo.bind(null, n)
}, React.createElement("source", {

src: i,
type: "video/mp4"
})), React.createElement("a", {

className: "playbutton videobtns",
ref: "playbtton" + n,
onClick: this.playVideo.bind(null, n)
}, React.createElement("span", {

className: "videoplaybtn",
"data-src": u
})))), this.total > 1  &&  d.push(React.createElement("li", {

key: "pagination-" + n,
className: "paginationitem " + p,
onClick: this.goToPage.bind(null, n)
}, React.createElement("span", {

className: "dotbutton"
})))
}.bind(this))), h.text  &&  (Array.isArray(h.text) ? e < h.text.length  &&  f.push(React.createElement("div", {

key: "txt",
className: "strctn"
}, this.breakLine(h.text[e]))) : f.push(React.createElement("div", {

key: "txt",
className: "strctn"
}, this.breakLine(h.text)))), r.push(React.createElement("div", {

key: "items",
className: "pitem "
}, f))
}
return this.pageNum   == =  d.length - 1  &&  (this.props.btntext, this.props.actioncall), React.createElement("div", {

    ref: "mount",
    className: "cardviewer" + a,
    style: o
}, React.createElement("div", {

className: "viewerheader"
}, React.createElement("div", {

className: "headerwrap"
}, React.createElement("div", {

className: "titlewrap"
}, t), React.createElement("span", {

className: "closecard",
onClick: this.close,
onMouseEnter: this._onMouseEnter,
onMouseLeave: this._onMouseLeave
}, React.createElement("img", {

className: this.state.hover ? "hover-img" : "",
src: l.default
}), React.createElement("img", {

className: this.state.hover ? "" : "hover-img",
src: s.default  ||  l.default
})))), React.createElement("div", {

className: "viewerbody"
}, React.createElement("div", {

className: "bodywrap",
ref: "guidecontens",
onMouseOver: this.handlebtnMouseOver,
onMouseOut: this.handlebtnMouseOut
}, React.createElement("div", {

className: "containerview",
ref: "scrollbar"
}, r))))
}
});
t.default = d
}
