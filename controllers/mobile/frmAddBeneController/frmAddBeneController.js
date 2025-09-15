define({ 
  username : "",
  appSessionId : "",
  timer:'timer',
  resetFeilds : ["tbxBeneName","tbxBeneAcc","tbxBeneMail","tbxBenePhone", "txtEnterPin"],
  mandatoryFeilds : [
    { 
       widgetName : "tbxBeneName",
       validationFunc(str){
          return !(str == "" || str == null);
       },
       errorMsg : "Please enter Valid Beneficiary name"
    },
    { 
       widgetName : "tbxBeneAcc",
       validationFunc(str){
          if(str == "" || str == null) return false;
          if(+str == 0)return false;
          return true;
       },
       errorMsg : "Please enter Valid Beneficiary account"
    }
  ],
  onNavigate : function(intent){
    if(intent && intent.hasOwnProperty("username")){
      this.username = intent.username;
    }  
    
  },
  preShow : function(){
    this.view.btnBeneSubmit.onClick = this.btnBeneSubmit_onClick;
    this.view.onDeviceBack = () => {
        if(this.view.flxLoading.isVisible) return;
        if(this.view.flxPasswordPrompt.isVisible){
          this.view.flxPasswordPrompt.setVisibility(false);
          return;
        }
        this.navigateToDashBoard();
    };
    this.view.flxLoading.onTouchStart = src =>{}
    this.view.flxPasswordPrompt.onTouchStart = src => {};
    this.view.Demoheader.imgLogout.onTouchStart = this.navigateToDashBoard;
    this.view.btnPasswordSubmit.onClick = this.btnPasswordSubmit_onClick;
    this.view.MobileApproveSDK.verifyPasswordCallback = this.verifyPasswordCallback;
    this.view.nonFinancialWithoutUI.actionCreateSuccess = this.actionCreateSuccess;
    this.view.nonFinancialWithoutUI.actionCreateFailure = this.actionCreateFailure;
    this.view.nonFinancialWithoutUI.actionSignSuccess = this.actionSignSuccess;
    this.view.nonFinancialWithoutUI.actionSignFailure = this.actionSignFailure;
    this.view.flxLoading.onTouchStart = source => {};
    this.resetUI();
  },

  navigateToDashBoard : function(){
    //alert("Navigating");
    var username = this.username;
    var intent = {
      "username" : username
    }
    let form = "frmBankDashboard";
    var dashboard = new kony.mvc.Navigation(form);
    dashboard.navigate(intent);
  },
  
  stepUp : function(){
    this.view.MobileApproveSDK.verifyPassword(null,true); 
    this.showPasswordScreen();
  },
  
  updateRMS : function(){
    this.view.nonFinancialWithoutUI.actionUpdate("rmsActionComplete");
  },
  
  signAction : function(){
     this.showLoading(true);
     this.view.nonFinancialWithoutUI.actionSign("password");
  },
  
  createAction : function(){
      this.showLoading(true);
      let sessionID = HidRmsSDKManager.getRMSAppSessionId() || null;
      let params = { action_type : "Add Beneficiary",
                   app_user_id : this.username};
      this.view.nonFinancialWithoutUI.actionCreate(params,sessionID);
  },
  
  verifyPasswordCallback : function(status, exp, exp_code){
     if(status =="success"){
        this.showPasswordScreen(false);
        this.signAction();
     }else{
       if(exp_code == "5004" || exp_code == "5003"){
         this.showPasswordScreen();
       }else if(exp_code == "5001"){
         this.showPasswordScreen();
         this.showPasswordError(true, "Invalid PIN");
       }else{
         this.showPasswordScreen();
         this.showPasswordError(true, "Something went wrong please try again");
       }
       this.showLoading(false);
     }
  },
  
  showPasswordScreen : function(visible = true){
     this.view.flxPasswordPrompt.setVisibility(visible);
     this.view.forceLayout();
  },
  
  showSuccessScreen : function(){
      let beneName = this.view.tbxBeneName.text;
      let beneAcc = this.view.tbxBeneAcc.text;
      let msg = `Successfully added Beneficiary ${beneName} with Account ${beneAcc}`;
      this.view.lblTSSuccessMsg.text = msg;
      this.view.flxBeneSuccess.setVisibility(true);
      let randomTimer = Math.floor(Math.random()*1000);
      this.timer = `timer${randomTimer}`;
      kony.timer.schedule(this.timer,()=> this.resetUI(),5,false);
  },
  
  showFailureScreen : function(){
     this.view.flxUserBlocked.setVisibility(true);
     let randomTimer = Math.floor(Math.random()*1000);
     this.timer = `timer${randomTimer}`;
     kony.timer.schedule(this.timer,()=> this.logout(),5,false);
  },
  
  resetUI : function(){
     this.view.flxPasswordPrompt.setVisibility(false);
     this.view.flxBeneSuccess.setVisibility(false);
     this.showPasswordError(false);
     for(let i of this.resetFeilds){
        this.view[i].text = "";
     }
    this.showLoading(false);
    this.view.flxUserBlocked.setVisibility(false);
    this.view.tbxBeneName.setFocus(false);
    this.view.tbxBeneAcc.setFocus(false);
    this.view.tbxBeneMail.setFocus(false);
    this.view.tbxBenePhone.setFocus(false);
  },
  
  showPasswordError : function(visible,errorMsg = ""){
    this.view.lblPwdError.text = errorMsg;
    this.view.lblPwdError.setVisibility(visible);
  },
  
  showLoading : function(visible){
    this.view.flxLoading.setVisibility(visible);
  },
  
  btnPasswordSubmit_onClick : function(){
     let pwd = this.view.txtEnterPin.text || "";
     if(pwd == ""){
        this.showPasswordError(true, "Please enter PIN");
        return;
     }
     this.showPasswordError(false);
     this.showLoading(true);
     this.view.MobileApproveSDK.verifyPassword(pwd,false);
  },
  
  btnBeneSubmit_onClick : function(){
    let [status,errorMsg] = this.validation();
    if(status == true){
       this.showBeneError(false);
       this.createAction();
    }else{
      this.showBeneError(true,errorMsg)
    }
  },
  
  actionCreateSuccess : function(success){
    this.showLoading(false);
    kony.print(JSON.stringify(success));
    var tags = success.tags || [];
    if(tags && tags.some(v => v == "USER-BLOCK")){
      this.showFailureScreen();
      return;
    }
    this.stepUp();
  },
  
  actionCreateFailure : function(error){
    this.showLoading(false);
    this.stepUp();
  },
  
  actionSignSuccess : function(success){
    this.updateRMS();
    this.showLoading(false);
    this.showSuccessScreen();
  },
  
  actionSignFailure : function(error){
    this.showLoading(false);
    this.showSuccessScreen();
  },
  validation(){
    for(let {widgetName, validationFunc, errorMsg} of this.mandatoryFeilds){
        if(!validationFunc(this.view[widgetName].text)) return [false, errorMsg];
    }
    return [true, ""];
  },
  
  showBeneError(visibility, errorMsg = ""){
     this.view.lblBeneCode.text = errorMsg;
     this.view.flxErrBeneCode.setVisibility(visibility);
  },
  
  logout(){
     var username = this.username
     this.view.MobileApproveSDK.logout(username);       
     let intent = {
       username
     }
     var frmAccounts = new kony.mvc.Navigation("frmPreLoginDashboard");
     frmAccounts.navigate(intent);
  }

});