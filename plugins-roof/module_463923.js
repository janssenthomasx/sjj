/**
 * Module: module_463923
 * Original ID: 463923
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.getComponentByType = t.createComponentByType = void 0;
var r = a(n(304883)),
o = a(n(624764)),
i = a(n(387531)),
s = a(n(415057)),
l = a(n(71188)),
u = a(n(602889)),
c = a(n(884202)),
d = a(n(648399)),
p = a(n(701364)),
f = a(n(32512)),
g = a(n(31074)),
h = a(n(796884)),
v = a(n(128782)),
m = a(n(523592)),
y = a(n(582924)),
S = a(n(614562)),
b = a(n(285252)),
_ = a(n(277872)),
C = a(n(799170)),
k = a(n(837330)),
P = a(n(902666)),
w = a(n(839071)),
M = n(717577),
x = n(176571),
H = n(98786),
R = a(n(734424)),
E = a(n(81840)),
T = a(n(267530)),
A = n(127857);
t.createComponentByType = function(e) {

    if (!e) return "";
    switch (e.type) {

        case HSFPConstants.PropertyBarType.SecondLevelNode:
        return r.default.createElement(o.default, {

            item: e,
            key: e.id
        });
    case HSFPConstants.PropertyBarType.ThirdLevelNode:
    return r.default.createElement(i.default, {

        item: e
    });
case HSFPConstants.PropertyBarType.RadioButton:
return r.default.createElement(s.default, {

    id: e.id,
    data: e.data
});
case HSFPConstants.PropertyBarType.LengthInput:
return r.default.createElement(l.default, {

    id: e.id,
    data: e.data
});
case HSFPConstants.PropertyBarType.SliderInput:
return r.default.createElement(u.default, {

    id: e.id,
    data: e.data
});
case HSFPConstants.PropertyBarType.SliderInputGroup:
return r.default.createElement(c.default, {

    id: e.id,
    data: e.data
});
case HSFPConstants.PropertyBarType.ImageButton:
return r.default.createElement(d.default, {

    id: e.id,
    data: e.data
});
case HSFPConstants.PropertyBarType.Switch:
return r.default.createElement(p.default, {

    id: e.id,
    data: e.data
});
case HSFPConstants.PropertyBarType.TabsSelect:
return r.default.createElement(_.default, {

    id: e.id,
    data: e.data
});
case HSFPConstants.PropertyBarType.Dropdownroomtypelist:
return r.default.createElement(g.default, {

    id: e.id,
    data: e.data
});
case HSFPConstants.PropertyBarType.DropdownList:
return r.default.createElement(h.default, {

    id: e.id,
    data: e.data
});
case HSFPConstants.PropertyBarType.DropdownInput:
return r.default.createElement(f.default, {

    id: e.id,
    data: e.data
});
case HSFPConstants.PropertyBarType.CheckBox:
return r.default.createElement(m.default, {

    id: e.id,
    data: e.data
});
case HSFPConstants.PropertyBarType.ColorPicker:
return r.default.createElement(y.default, {

    id: e.id,
    data: e.data
});
case HSFPConstants.PropertyBarType.Button:
case HSFPConstants.PropertyBarType.ImageTextButton:
return r.default.createElement(S.default, {

    id: e.id,
    data: e.data
});
case HSFPConstants.PropertyBarType.BlockAlign:
return r.default.createElement(C.default, {

    id: e.id,
    data: e.data
});
case HSFPConstants.PropertyBarType.LabelRadioButton:
return r.default.createElement(b.default, {

    id: e.id,
    data: e.data
});
case HSFPConstants.PropertyBarType.LabelButton:
return r.default.createElement(k.default, {

    id: e.id,
    data: e.data
});
case HSFPConstants.PropertyBarType.NoChoice:
return r.default.createElement(P.default, {

    id: e.id,
    data: e.data
});
case HSFPConstants.PropertyBarType.CheckBlock:
return r.default.createElement(w.default, {

    id: e.id,
    data: e.data
});
case HSFPConstants.PropertyBarType.TpzzLabelRadioInput:
return r.default.createElement(R.default, {

    id: e.id,
    data: e.data
});
case HSFPConstants.PropertyBarType.LabelButtons:
return r.default.createElement(E.default, {

    id: e.id,
    data: e.data
});
case HSFPConstants.PropertyBarType.LabelInput:
return r.default.createElement(T.default, {

    id: e.id,
    data: e.data
});
case HSFPConstants.PropertyBarType.RotateButton:
return r.default.createElement(A.RotateButton, {

    id: e.id,
    data: e.data
});
case HSFPConstants.PropertyBarType.AxialRotation:
return r.default.createElement(M.AxialRotation, {

    id: e.id,
    data: e.data
});
case HSFPConstants.PropertyBarType.DropdownAreaList:
return r.default.createElement(v.default, {

    id: e.id,
    data: e.data
});
case HSFPConstants.PropertyBarType.MultiSelectButton:
return r.default.createElement(x.MultiSelectButton, {

    id: e.id,
    data: e.data
});
case HSFPConstants.PropertyBarType.SchematicDiagram:
return r.default.createElement(H.SchematicDiagram, {

    id: e.id,
    data: e.data
});
default:
if (e.getRenderItem) return e.getRenderItem()
}
return ""
},
t.getComponentByType = function(e) {

    switch (e) {

        case HSFPConstants.PropertyBarType.SecondLevelNode:
        return o.default;
        case HSFPConstants.PropertyBarType.ThirdLevelNode:
        return i.default;
        case HSFPConstants.PropertyBarType.RadioButton:
        return s.default;
        case HSFPConstants.PropertyBarType.LengthInput:
        return l.default;
        case HSFPConstants.PropertyBarType.SliderInput:
        return u.default;
        case HSFPConstants.PropertyBarType.SliderInputGroup:
        return c.default;
        case HSFPConstants.PropertyBarType.ImageButton:
        return d.default;
        case HSFPConstants.PropertyBarType.Switch:
        return p.default;
        case HSFPConstants.PropertyBarType.TabsSelect:
        return _.default;
        case HSFPConstants.PropertyBarType.Dropdownroomtypelist:
        return g.default;
        case HSFPConstants.PropertyBarType.DropdownList:
        return h.default;
        case HSFPConstants.PropertyBarType.CheckBox:
        return m.default;
        case HSFPConstants.PropertyBarType.ColorPicker:
        return y.default;
        case HSFPConstants.PropertyBarType.Button:
        case HSFPConstants.PropertyBarType.ImageTextButton:
        return S.default;
        case HSFPConstants.PropertyBarType.BlockAlign:
        return C.default;
        case HSFPConstants.PropertyBarType.LabelRadioButton:
        return b.default;
        case HSFPConstants.PropertyBarType.LabelButton:
        return k.default;
        case HSFPConstants.PropertyBarType.NoChoice:
        return P.default;
        case HSFPConstants.PropertyBarType.CheckBlock:
        return w.default;
        case HSFPConstants.PropertyBarType.TpzzLabelRadioInput:
        return R.default;
        case HSFPConstants.PropertyBarType.LabelButtons:
        return E.default;
        case HSFPConstants.PropertyBarType.LabelInput:
        return T.default;
        case HSFPConstants.PropertyBarType.RotateButton:
        return A.RotateButton;
        case HSFPConstants.PropertyBarType.AxialRotation:
        return M.AxialRotation;
        case HSFPConstants.PropertyBarType.MultiSelectButton:
        return x.MultiSelectButton;
        default:
        return d.default
    }
}
}
