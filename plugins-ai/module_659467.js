/**
 * Module: module_659467
 * Original ID: 659467
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.applyMoodBoardLayout = function(e) {

    return u.apply(this, arguments)
};
var o = a(n(796219)),
i = a(n(751224));

function r(e, t) {

    return l.apply(this, arguments)
}

function l() {

    return (l = (0, i.default)(o.default.mark((function e(t, n) {

        var a, i;
        return o.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return e.prev = 0, a = new HSApp.Util.HomeStylerImportProvider(null), e.next = 1, a.cleanHouse(t, n);
                case 1:
                e.next = 3;
                break;
                case 2:
                throw e.prev = 2, i = e.catch(0), console.error("清空房间失败:", i), i;
                case 3:
                case "end":
                return e.stop()
            }
    }), e, null, [
    [0, 2]
])
})))).apply(this, arguments)
}

function s(e) {

    return c.apply(this, arguments)
}

function c() {

    return (c = (0, i.default)(o.default.mark((function e(t) {

        var n;
        return o.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return e.prev = 0, e.next = 1, HSCatalog.Manager.instance().getProductsBySeekIds(t.modelInfo.map((function(e) {

                    return e.modelId
                })), !0, !0);
            case 1:
            return e.abrupt("return", e.sent);
            case 2:
            throw e.prev = 2, n = e.catch(0), console.error("获取产品元数据失败:", n), n;
            case 3:
            case "end":
            return e.stop()
        }
}), e, null, [
[0, 2]
])
})))).apply(this, arguments)
}

function u() {

    return (u = (0, i.default)(o.default.mark((function e(t) {

        var n, a, i, l, c, u, p, d, g, f;
        return o.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                if (n = t.room, a = t.moodBoardData, i = t.app, l = t.clearBeforeApply, c = t.freezeProcess, u = t.unfreezeProcess, n  &&  a) {

                    e.next = 1;
                    break
                }
            throw new Error("房间或情绪板数据无效");
            case 1:
            if (!l) {

                e.next = 2;
                break
            }
        return e.next = 2, r(!1, n);
        case 2:
        return c  &&  c(), e.next = 3, s(a);
        case 3:
        if ((p = e.sent)  &&  0  ! ==   Object.keys(p).length) {

            e.next = 4;
            break
        }
    throw new Error("无法获取模型 Meta 数据");
    case 4:
    return e.prev = 4, u  &&  u(), d = i.transManager.createRequest(HSFPConstants.RequestType.ConstraintLayout.ApplyMoodBoardLayout, [n, a, p]), e.next = 5, i.transManager.commitAsync(d);
    case 5:
    return g = e.sent, c  &&  c(), e.abrupt("return", Array.from(new Set(g)));
    case 6:
    throw e.prev = 6, f = e.catch(4), console.error("应用情绪板布局失败:", f), f;
    case 7:
    return e.prev = 7, u  &&  u(), e.finish(7);
    case 8:
    case "end":
    return e.stop()
}
}), e, null, [
[4, 6, 7, 8]
])
})))).apply(this, arguments)
}
}
