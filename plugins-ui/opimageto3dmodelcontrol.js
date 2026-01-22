/**
 * Module: OpImageTo3DModelControl
 * Original ID: 628600
 * Exports: OpImageTo3DModelControl
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.OpImageTo3DModelControl = void 0;
var o = i(n(796219)),
a = i(n(751224)),
r = i(n(684190)),
s = i(n(999944)),
l = i(n(126007)),
c = i(n(474653)),
u = i(n(690294)),
d = n(901869),
p = n(75631);

function h(e, t, n) {

    return t = (0, c.default)(t),
    (0, l.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}
t.OpImageTo3DModelControl = function(e) {

    function t() {

        return (0, r.default)(this, t),
        h(this, t)
    }
return (0, u.default)(t, e),
(0, s.default)(t, [{

        key: "onExecute",
        value: (n = (0, a.default)(o.default.mark((function e(t) {

            var n, i, a, r = this;
            return o.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    a = [{

                            index: 1,
                            label: ResourceManager.getString("homegpt_Image_To_Model_upload_btn"),
                            isConfirmUploadBtn: !0
                        }, {

                        index: 0,
                        label: ResourceManager.getString("homegpt_render_cam_point_cancel_tip")
                    }], this.onQuerySelection(ResourceManager.getString("homegpt_Image_To_Model_tip").replace(/{
                totalCount
            }/g, "".concat(null   == =  (n = adskUser)  ||  void 0   == =  n  ||  null   == =  (n = n.aigcBeifits)  ||  void 0   == =  n ? void 0 : n.totalCount)).replace(/{
            aiModelerCount
        }/g, "".concat(null   == =  (i = adskUser)  ||  void 0   == =  i  ||  null   == =  (i = i.aigcBeifits)  ||  void 0   == =  i ? void 0 : i.aiModelerCount)), a, (function(e) {

        1  ==  e ? (0, d.trackLog)("Home.Copilot.ImageTo3DModel.Upload", "点击图片上传生成3D模型") : (t.result = {

            actionType: "cancel"
        }, r.onFinish("success", ResourceManager.getString("homegpt_Image_To_Model_cancel_tip"), t), (0, d.trackLog)("Home.Copilot.ImageTo3DModel.Cancel", "取消点击图片上传生成3D模型"))
}), {

type: "link",
text: ResourceManager.getString("homegpt_Image_To_Model_link_tip"),
url: "https://www.homestyler.com/forum/view/1867520537999974402"
});
case 1:
case "end":
return e.stop()
}
}), e, this)
}))), function(e) {

return n.apply(this, arguments)
})
}], [{

key: "getId",
value: function() {

    return p.OperationId.ImageTo3DModel
}
}]);
var n
}(p.BaseOperation)
}
