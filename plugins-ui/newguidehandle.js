/**
 * Module: NewGuideHandle
 * Original ID: 392386
 * Exports: NewGuideHandle
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NewGuideHandle = void 0;
var o = i(n(796219)),
a = i(n(797560)),
r = i(n(751224)),
s = i(n(684190)),
l = i(n(999944)),
c = n(269055),
u = n(838296),
d = n(635589);

function p(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var i = Object.getOwnPropertySymbols(e);
        t  &&  (i = i.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, i)
}
return n
}
t.NewGuideHandle = function() {

    return (0, l.default)((function e() {

        (0, s.default)(this, e), this.options = void 0, this.stepNumber = void 0, this.signalStepChange = void 0, this.stepNumber = 0, this.next = this.next.bind(this), this.finishGuide = this.finishGuide.bind(this), this.SkipAll = this.SkipAll.bind(this), this.onLearMore = this.onLearMore.bind(this), this.signalStepChange = new d.HSCore.Util.Signal
    }), [{

        key: "startGuide",
        value: function() {

            this.options = (0, c.getOptions)(), this.jumpStep(0), this.log({

                type: "start",
                guideType: "tip"
            })
    }
}, {

key: "SkipAll",
value: (h = (0, r.default)(o.default.mark((function e() {

    var t, n;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.next = 1, null   == =  (t = this.options[this.stepNumber])  ||  void 0   == =  t  ||  null   == =  (n = t.skip)  ||  void 0   == =  n ? void 0 : n.call(t);
            case 1:
            this.end(), this.log({

                type: "skip",
                guideType: "tip",
                guideOption: {

                    stepAccurateNum: this.stepNumber
                }
        });
    case 2:
    case "end":
    return e.stop()
}
}), e, this)
}))), function() {

return h.apply(this, arguments)
})
}, {

key: "finishGuide",
value: (i = (0, r.default)(o.default.mark((function e() {

    var t, n;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.next = 1, null   == =  (t = this.options[this.stepNumber])  ||  void 0   == =  t  ||  null   == =  (n = t.next)  ||  void 0   == =  n ? void 0 : n.call(t, this);
            case 1:
            this.end(), this.log({

                type: "end",
                guideType: "tip"
            });
        case 2:
        case "end":
        return e.stop()
    }
}), e, this)
}))), function() {

return i.apply(this, arguments)
})
}, {

key: "end",
value: (n = (0, r.default)(o.default.mark((function e() {

    var t;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            t = HSApp.Util.Url.replaceParamsInUrl({

                guide: void 0,
                guidetype: void 0,
                hasAssetId: void 0
            }), HSApp.Util.Url.addWindowHistoryState("newGuide", "newGuide", t), this.destroyGuideWidget();
        case 1:
        case "end":
        return e.stop()
    }
}), e, this)
}))), function() {

return n.apply(this, arguments)
})
}, {

key: "pre",
value: function() {

    this.stepNumber  <=  0  ||  this.jumpStep(this.stepNumber - 1)
}
}, {

key: "next",
value: function() {

    var e;
    return this.stepNumber  >=  (null   == =  (e = this.options)  ||  void 0   == =  e ? void 0 : e.length) - 1 ? this.finishGuide() : this.jumpStep(this.stepNumber + 1)
}
}, {

key: "jumpStepById",
value: (t = (0, r.default)(o.default.mark((function e(t) {

    var n;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (!((n = this.options.findIndex((function(e) {

                return e.id   == =  t
            })))  >=  0)) {

            e.next = 1;
            break
        }
    return e.abrupt("return", this.jumpStep(n));
    case 1:
    case "end":
    return e.stop()
}
}), e, this)
}))), function(e) {

return t.apply(this, arguments)
})
}, {

key: "getNowStep",
value: function() {

    return this.options[this.stepNumber]
}
}, {

key: "jumpStep",
value: (e = (0, r.default)(o.default.mark((function e(t) {

    var n, i, a, r;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return a = this.options[this.stepNumber], e.next = 1, null  ==  a  ||  null   == =  (n = a.next)  ||  void 0   == =  n ? void 0 : n.call(a, this);
            case 1:
            return r = this.options[t], e.next = 2, null  ==  r  ||  null   == =  (i = r.pre)  ||  void 0   == =  i ? void 0 : i.call(r, this);
            case 2:
            this.stepNumber = t, this.refreshRender(), this.log({

                type: "action",
                guideOption: {

                    stepAccurateNum: t
                },
            guideType: "tip"
        });
    case 3:
    case "end":
    return e.stop()
}
}), e, this)
}))), function(t) {

return e.apply(this, arguments)
})
}, {

key: "log",
value: function(e) {

    this.signalStepChange.dispatch(e);
    var t = HSApp.Util.EventTrack.instance();
    if ("end"   == =  e.type) t.track(HSApp.Util.EventGroupEnum.NewUserGuide, "finish_new_user_guide_tip_event");
    else if ("skip"   == =  e.type) t.track(HSApp.Util.EventGroupEnum.NewUserGuide, "skip_all_new_user_guide_tip_event", {

        step: e.guideOption.stepAccurateNum
    });
else if ("action"   == =  e.type) {

    var n;
    t.track(HSApp.Util.EventGroupEnum.NewUserGuide, "action_new_user_guide_tip_event", {

        step: null   == =  (n = e.guideOption)  ||  void 0   == =  n ? void 0 : n.stepAccurateNum
    })
} else if ("learnMore"   == =  e.type) {

var i;
t.track(HSApp.Util.EventGroupEnum.NewUserGuide, "learn_more_new_user_guide_tip_event", {

    step: null   == =  (i = e.guideOption)  ||  void 0   == =  i ? void 0 : i.stepAccurateNum
})
}
}
}, {

key: "onLearMore",
value: function() {

    this.log({

        type: "learnMore",
        guideOption: {

            stepAccurateNum: this.stepNumber
        },
    guideType: "tip"
})
}
}, {

key: "refreshRender",
value: function() {

    this.renderTo(this.options[this.stepNumber])
}
}, {

key: "renderTo",
value: function(e) {

    var t;
    t = function(e) {

        for (var t = 1; t < arguments.length; t++) {

            var n = null  !=  arguments[t] ? arguments[t] : {
            };
        t % 2 ? p(Object(n), !0).forEach((function(t) {

            (0, a.default)(e, t, n[t])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : p(Object(n)).forEach((function(t) {

        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
    }))
}
return e
}({
}, t = "function"  ==  typeof e.tip ? e.tip() : e.tip);
var n = document.querySelector(".guideSystem");
n  &&  ReactDOM.render(React.createElement(u.Guide, {

    tip: t,
    stepNumber: this.stepNumber,
    stepTotal: this.options.length,
    onSkipAll: this.SkipAll,
    onNext: this.next,
    onFinish: this.finishGuide,
    onLearnMore: this.onLearMore
}), n)
}
}, {

key: "destroyGuideWidget",
value: function() {

    try {

        var e = document.querySelector(".guideSystem");
        ReactDOM.unmountComponentAtNode(e)
    } catch (e) {
}
}
}]);
var e,
t,
n,
i,
h
}()
}
