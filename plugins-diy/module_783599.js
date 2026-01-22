/**
 * Module: module_783599
 * Original ID: 783599
 */

(__unused_webpack_module, exports, __webpack_require__) => {

    "use strict";
    var _interopRequireDefault = __webpack_require__(283673);
    Object.defineProperty(exports, "__esModule", {

        value: !0
    }),
exports.default = void 0;
var _classCallCheck2 = _interopRequireDefault(__webpack_require__(684190)),
_createClass2 = _interopRequireDefault(__webpack_require__(999944)),
_possibleConstructorReturn2 = _interopRequireDefault(__webpack_require__(126007)),
_getPrototypeOf2 = _interopRequireDefault(__webpack_require__(474653)),
_inherits2 = _interopRequireDefault(__webpack_require__(690294));
__webpack_require__(987294);
var _spinnerAnimation = _interopRequireDefault(__webpack_require__(686454));

function _callSuper(e, t, n) {

    return t = (0, _getPrototypeOf2.default)(t),
    (0, _possibleConstructorReturn2.default)(e, _isNativeReflectConstruct() ? Reflect.construct(t, n  ||  [], (0, _getPrototypeOf2.default)(e).constructor) : t.apply(e, n))
}

function _isNativeReflectConstruct() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (_isNativeReflectConstruct = function() {

    return !!e
})()
}
var PLUGIN_CUSTOMIZEDMODELING_SNAPPING_PLANE_HELP_COOKIE = "plugin_customizedModeling_snapping_plane_help_cookie",
SnappingPlaneHelp = function(e) {

    function t(e) {

        var n;
        return (0, _classCallCheck2.default)(this, t),
        (n = _callSuper(this, t, [e]))._destroyComponent = function() {

            SnappingPlaneHelpCtrl.destroy()
        },
    n._renderTipTitleFirst = function() {

        var e = n.state.tipTitleFirst;
        return e ? React.createElement("div", null, e) : null
    },
n._renderTipTitleSecond = function() {

    var e = n.state.tipTitleSecond;
    return e ? React.createElement("div", null, e) : null
},
n._renderVideo = function() {

    var e = n.state.video;
    return e ? React.createElement("video", {

        width: "240",
        height: "135px",
        poster: _spinnerAnimation.default,
        autoPlay: "autoplay",
        loop: "loop",
        className: "pvideo"
    }, React.createElement("source", {

    src: (HSApp.PartnerConfig.RES_BASEPATH  ||  HSApp.Config.RES_BASEPATH  ||  "") + e,
    type: "video/mp4"
})) : null
},
n._renderNomoreShow = function() {

    var e = n.state.nomoreShow ? n.state.nomoreShow : ResourceManager.getString("plugin_customizedmodeling_showall_ok");
    return e ? React.createElement("div", {

        className: "nomore-show"
    }, React.createElement("span", {

    onClick: n._destroyComponent
}, e)) : null
},
n.state = {

    tipTitleFirst: e.data.tipTitleFirst,
    tipTitleSecond: e.data.tipTitleSecond,
    video: e.data.video,
    nomoreShow: e.data.nomoreShow,
    containerElement: e.data.containerElement
},
n
}
return (0, _inherits2.default)(t, e),
(0, _createClass2.default)(t, [{

        key: "componentDidMount",
        value: function() {
        }
}, {

key: "render",
value: function() {

    return React.createElement("div", {

        className: "tip-wrap"
    }, !1, React.createElement("div", {

    className: "tip-body"
}, this._renderTipTitleFirst(), this._renderTipTitleSecond(), this._renderNomoreShow()))
}
}])
}(React.Component),
SnappingPlaneHelpCtrl = exports.default = function() {

    function SnappingPlaneHelpCtrl() {

        (0, _classCallCheck2.default)(this, SnappingPlaneHelpCtrl)
    }
return (0, _createClass2.default)(SnappingPlaneHelpCtrl, null, [{

        key: "create",
        value: function create(callback) {

            var snappingPlaneHelpCookie = SnappingPlaneHelpCtrl.getCookie();
            if (snappingPlaneHelpCookie  &&  eval(snappingPlaneHelpCookie)) return callback  &&  callback();
            var eleWrap = document.getElementsByClassName("plugin_customizedModeling_snapping_plane_help");
            if (eleWrap  &&  eleWrap[0]) {

                var element = document.getElementById("snapping-plane-help-tip");
                if (!element) {

                    var containerElementWrap = eleWrap[0],
                    tipTitleFirst = ResourceManager.getString("plugin_customizedModeling_snapping_plane_tip_first"),
                    tipTitleSecond = ResourceManager.getString("plugin_customizedModeling_snapping_plane_tip_second"),
                    video = "userguide/res/video/snappingPlaneHelp.mp4",
                    nomoreShow = ResourceManager.getString("plugin_customizedModeling_snapping_help_known"),
                    containerElement = document.createElement("div");
                    containerElement.setAttribute("id", "snapping-plane-help-tip"), containerElementWrap.appendChild(containerElement);
                    var data = {

                        tipTitleFirst,
                        tipTitleSecond,
                        video,
                        nomoreShow,
                        containerElement
                    };
                ReactDOM.render(React.createElement(SnappingPlaneHelp, {

                    data
                }), containerElement), callback  &&  callback()
        }
}
}
}, {

key: "getCookie",
value: function() {

    return $.cookie(PLUGIN_CUSTOMIZEDMODELING_SNAPPING_PLANE_HELP_COOKIE)
}
}, {

key: "setCookie",
value: function(e) {

    $.cookie(PLUGIN_CUSTOMIZEDMODELING_SNAPPING_PLANE_HELP_COOKIE, e)
}
}, {

key: "hoverCreate",
value: function() {

    SnappingPlaneHelpCtrl.setCookie(!1), SnappingPlaneHelpCtrl.create()
}
}, {

key: "destroy",
value: function() {

    var e = document.getElementById("snapping-plane-help-tip");
    e  &&  (ReactDOM.unmountComponentAtNode(e), e.parentNode.removeChild(e)), SnappingPlaneHelpCtrl.setCookie(!0)
}
}])
}()
}
