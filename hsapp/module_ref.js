/**
 * Module: module_ref
 * Original ID: ref
 */

t => {

    if (!t) return;
    {

        const i = document.querySelector(".editor2dContainer");
        if (!i) return;
        e.en.restoreData = {

            parentEle: i.parentElement  ||  void 0,
            style: i.getAttribute("style")  ||  void 0
        },
    i.removeAttribute("style"),
    t.appendChild(i)
}
const i = t.getBoundingClientRect(),
n = HSApp.App.getApp();
n.getActive2DView().resize(i.width, i.height),
n.getActive2DView().fit(),
e.en.updateRestoreData({

    appSetting: {

        cameraVisible: n.appSettings.getViewItem("cameraVisible"),
        gridVisible: n.appSettings.getViewItem("gridVisible"),
        dimensionVisiable: n.appSettings.getViewItem("dimensionVisiable")
    }
}),
n.appSettings.setViewSetting([{

        key: "cameraVisible",
        value: !1
    }, {

    key: "gridVisible",
    value: !1
}, {

key: "dimensionVisiable",
value: !1
}]),
n.updateDocumentWithViewOptions()
}
