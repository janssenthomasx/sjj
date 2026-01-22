/**
 * Module: module_86830
 * Original ID: 86830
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
n(481671);
var l = n(967235),
s = n(655291),
c = (0, o.default)({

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
    buttonAction: this.props.actioncall
}
},
componentDidMount: function() {

    $(this.refs.scrollbar).perfectScrollbar({

        suppressScrollX: !0
    });
var e = $(ReactDOM.findDOMNode(this.refs.scrollbar));
e.find("video")  &&  e.find("video").eq(0).click(), this.pageNum = 0, ResourceManager.injectSVGImage(".videoplaybtn")
},
componentDidUpdate: function() {

    $(this.refs.scrollbar).perfectScrollbar("update"), ResourceManager.injectSVGImage(".videoplaybtn")
},
componentWillUnmount: function() {

    $(this.refs.scrollbar).perfectScrollbar("destroy"), this.pageNum = 0, this.total = 0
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
    i = this.props.skipmsg,
    a = this.props.keytype   == =  hsw.plugin.userguide.cardTypeEnum.workflow ? this.props.btntext : this.state.buttonText,
    o = this.state.buttonAction,
    r = this.state.position,
    c = this.props.isfixedheight ? " fixedheight" : "",
    u = r,
    d = [],
    p = [],
    g = "",
    h = " hidden";
    if (n  &&  n.length) {

        var f = n[0],
        m = [];
        f.image  &&  Array.isArray(f.image)  &&  (this.total = f.image.length, f.image.forEach(function(t, n) {

            e   == =  n ? (g = " actived", h = "") : (g = "", h = " hidden");
            var i = this.isFullUrl(t) ? t : this.props.baseurl + t;
            m.push(React.createElement("div", {

                key: "imgs-" + n,
                className: "pageitem imgctn" + h
            }, React.createElement("img", {

            src: i,
            className: "pimg"
        }))), this.total > 1  &&  p.push(React.createElement("li", {

        key: "pagination-" + n,
        className: "paginationitem " + g,
        onClick: this.goToPage.bind(null, n)
    }, React.createElement("span", {

    className: "dotbutton"
})))
}.bind(this))), f.video  &&  Array.isArray(f.video)  &&  (this.total = f.video.length, f.video.forEach(function(t, n) {

e   == =  n ? (g = " actived", h = "") : (g = "", h = " hidden");
var i = this.isFullUrl(t) ? t : this.props.baseurl + t;
m.push(React.createElement("div", {

    key: "video-" + n,
    className: "pageitem videoctn video-" + n + h
}, React.createElement("video", {

width: "auto",
height: "auto",
poster: l,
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
"data-src": s
})))), this.total > 1  &&  p.push(React.createElement("li", {

key: "pagination-" + n,
className: "paginationitem " + g,
onClick: this.goToPage.bind(null, n)
}, React.createElement("span", {

className: "dotbutton"
})))
}.bind(this))), p.length  &&  (a = ResourceManager.getString("userguide_next"), o = this.goNextPage, m.push(React.createElement("div", {

ref: "pagination",
className: "paginationview"
}, React.createElement("ul", null, p)))), f.text  &&  (Array.isArray(f.text) ? e < f.text.length  &&  m.push(React.createElement("div", {

key: "txt",
className: "strctn"
}, this.breakLine(f.text[e]))) : m.push(React.createElement("div", {

key: "txt",
className: "strctn"
}, this.breakLine(f.text)))), d.push(React.createElement("div", {

key: "items",
className: "pitem "
}, m))
}
return this.pageNum   == =  p.length - 1  &&  (a = this.props.btntext, o = this.props.actioncall), React.createElement("div", {

    ref: "mount",
    className: "cardvieweritem" + c,
    style: u
}, React.createElement("div", {

className: "viewerheader"
}, React.createElement("div", {

className: "headerwrap"
}, t), React.createElement("span", {

className: "closecard",
onClick: this.close
}, "x")), React.createElement("div", {

className: "viewerbody"
}, React.createElement("div", {

className: "bodywrap",
ref: "guidecontens",
onMouseOver: this.handlebtnMouseOver,
onMouseOut: this.handlebtnMouseOut
}, React.createElement("div", {

className: "containerview",
ref: "scrollbar"
}, d))), React.createElement("div", {

className: "viewerfooter"
}, React.createElement("div", {

className: "footerwrap"
}, React.createElement("div", {

className: "actionbuttons"
}, React.createElement("a", {

title: i,
className: "skipmsg",
onClick: this.skipAction
}, i), React.createElement("button", {

type: "button",
title: a,
className: "btn btn-default surebtn",
onClick: o
}, a)))))
}
});
t.default = c
}
