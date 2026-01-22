/**
 * Module: RuleTypeEnum
 * Original ID: 96366
 * Exports: LightingRuleManager, RuleTypeEnum
 */

(e, t, o) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.LightingRuleManager = t.RuleTypeEnum = void 0;
const i = o(22777),
n = o(60032),
r = o(90252),
a = o(81455),
s = o(48230),
l = o(13113),
c = o(30599),
d = o(10973),
h = o(79957),
u = o(87067),
g = o(79900),
p = o(86753);
t.RuleTypeEnum = {

    Unknown: "unknown",
    HeadLightRule: "head light rule",
    SingleSeatLightRule: "single seat rule",
    MultipleSeatLightRule: "multiple seat rule",
    CornerSofaLightRule: "corner sofa rule",
    BedLightRule: "bed rule",
    TableLightRule: "table rule",
    BathroomCabinetRule: "bath cabinet rule",
    CabinetRule: "cabinet rule",
    DecorativePictureRule: "decorate picture rule",
    TVCabinetRule: "TV rule",
    ToiletLightRule: "toilet rule",
    WindowLightRule: "window rule",
    DownLightRule: "down light rule"
},
Object.freeze(t.RuleTypeEnum),
t.LightingRuleManager = class {

    constructor(e) {

        this._rules = new Map,
        this._init(e)
    }
getRules() {

    const e = Array.from(this._rules.values());
    return e.sort(((e, t) => e.priority() - t.priority())),
    e
}
getRule(e) {

    return this._rules.get(e)
}
_init(e) {

    this._register(t.RuleTypeEnum.SingleSeatLightRule, new n.default(i.RuleConfig.singleSeat, t.RuleTypeEnum.SingleSeatLightRule)),
    this._register(t.RuleTypeEnum.CornerSofaLightRule, new a.default(i.RuleConfig.cornerSofa, t.RuleTypeEnum.CornerSofaLightRule, 9)),
    this._register(t.RuleTypeEnum.MultipleSeatLightRule, new r.default(i.RuleConfig.multipleSeat, t.RuleTypeEnum.MultipleSeatLightRule, 12)),
    this._register(t.RuleTypeEnum.TableLightRule, new l.default(i.RuleConfig.diningTable, t.RuleTypeEnum.TableLightRule)),
    this._register(t.RuleTypeEnum.BedLightRule, new s.default(i.RuleConfig.bed, t.RuleTypeEnum.BedLightRule)),
    this._register(t.RuleTypeEnum.BathroomCabinetRule, new c.default(i.RuleConfig.bathroomCabinet, t.RuleTypeEnum.BathroomCabinetRule, 8)),
    this._register(t.RuleTypeEnum.CabinetRule, new d.default(i.RuleConfig.cabinet, t.RuleTypeEnum.CabinetRule, 8)),
    this._register(t.RuleTypeEnum.TVCabinetRule, new u.default(i.RuleConfig.tvCabinet, t.RuleTypeEnum.TVCabinetRule, 9)),
    this._register(t.RuleTypeEnum.DecorativePictureRule, new h.default(i.RuleConfig.decorativePicture, t.RuleTypeEnum.DecorativePictureRule, 8)),
    this._register(t.RuleTypeEnum.ToiletLightRule, new g.default(i.RuleConfig.toilet, t.RuleTypeEnum.ToiletLightRule)),
    this._register(t.RuleTypeEnum.DownLightRule, new p.default(i.RuleConfig.downLight, t.RuleTypeEnum.DownLightRule))
}
_register(e, t) {

    this._rules.set(e, t)
}
}
}
