/**
 * Module: module_value
 * Original ID: value
 */

function(e) {

    LiveHint.hide();
    var t = null  ==  e ? void 0 : e.data,
    n = this.app.selectionManager.selected()[0];
    if (n instanceof s.HSCore.Model.NCustomizedParametricStairs) {

        t.push({

            type: HSFPConstants.PropertyBarType.PropertyBar,
            label: n.displayName
        });
    var a = "parameter-setting-first-level",
    r = this.getParameterSettingItems(n, a),
    o = this.getStyleSettingItems(n);
    t.push.apply(t, [{

            id: a,
            label: ResourceManager.getString("plugin_propertybar_parameter_setting"),
            type: HSFPConstants.PropertyBarType.FirstLevelNode,
            items: r,
            order: 10,
            className: "parameter-setting-first-level"
        }, {

        id: "customized-content-style-setting",
        label: ResourceManager.getString("plugin_propertybar_style_setting"),
        type: HSFPConstants.PropertyBarType.FirstLevelNode,
        items: o,
        order: 20
    }])
}
}
