function AS_FlexContainer_h6ab95a3286245b4a338b654804ea956(eventobject, x, y) {
    var self = this;

    function _ide_onTouchEnd_e16125205832497d8abf2d2aa8d40e94_Callback() {}
    function _ide_onTouchEnd_ac7f792a36ef43388bd487fb637929b0_Callback() {}
    self.view.flxExtraMenus.isVisible = true;
    self.view.flxMenusAnim.animate(
    kony.ui.createAnimation({
        "100": {
            "bottom": "-100%",
            "stepConfig": {
                "timingFunction": kony.anim.EASE
            }
        }
    }), {
        "delay": 0,
        "iterationCount": 1,
        "fillMode": kony.anim.FILL_MODE_FORWARDS,
        "duration": 0.001
    }, {
        "animationEnd": _ide_onTouchEnd_ac7f792a36ef43388bd487fb637929b0_Callback
    });
    self.view.flxMenusAnim.animate(
    kony.ui.createAnimation({
        "100": {
            "stepConfig": {
                "timingFunction": kony.anim.EASE
            },
            "bottom": "-20%"
        }
    }), {
        "delay": 0,
        "iterationCount": 1,
        "fillMode": kony.anim.FILL_MODE_FORWARDS,
        "duration": 0.5
    }, {
        "animationEnd": _ide_onTouchEnd_e16125205832497d8abf2d2aa8d40e94_Callback
    });
}