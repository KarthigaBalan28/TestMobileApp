define({ 
  onNavigate(intent){
    let user = "User";
    if(intent && intent.hasOwnProperty("username")){
      user = intent.username
      this.username = user
    }
    this.view.lblUserName.text = user;
  },
  interval:59,
  securecodetimer:"securecodetimer",
  updatePinTimer:'updatepintimer',
  Constants:{
    GREET_MORNING : kony.i18n.getLocalizedString("i18n.hid.mb.common.goodMorning"),
    GREET_NOON : kony.i18n.getLocalizedString("i18n.hid.mb.common.goodNoon"),
    GREET_EVENING : kony.i18n.getLocalizedString("i18n.hid.mb.common.goodEvening"),
    ERROR_PIN_NOT_ENTERED : kony.i18n.getLocalizedString("i18n.hid.mb.activation.enterPin"),
    PIN_INCORRECT : kony.i18n.getLocalizedString("i18n.hid.mb.approveNotification.incorrectPin"),
    ERROR_INTERNET_CONNECTION : kony.i18n.getLocalizedString("i18n.hid.mb.activation.internetOfflineRetry"),
  },
  
  preShow(){
    let date = new Date();
    let h = date.getHours();
    
    this.view.flxLoading.setVisibility(false);
	this.view.onDeviceBack = ()=>{
      if(this.view.flxUpdatePassword.isVisible){
         this.resetUpdatePasswordUI();
         this.view.flxUpdatePassword.setVisibility(false);
       }
        if(this.view.flxSecureCode.isVisible){
           this.resetSecureCodeUI();
        }else{
          kony.application.exit();
        }
    }
    
    if(h > 0 && h < 12){
      this.view.lblGreetings.text = this.Constants.GREET_MORNING;
    }else if( h >= 12 && h < 4){
      this.view.lblGreetings.text = this.Constants.GREET_NOON;
    }else{
       this.view.lblGreetings.text = this.Constants.GREET_EVENING;
    }
    this.view.flxOfflineTS.onTouchEnd = this.flxOfflineTS_onClick;
    this.view.flxSecureCode.onTouchEnd= this.secureCode_onClick;
    this.view.flxScanQR.onTouchEnd = this.scanQR_onClick;
    this.view.flxScanAndApprove.onTouchEnd = this.scanQRForApprove_onClick;
    this.view.btnSecureCodeConfirmOk.onClick = this.btnSecureCodeConfirmOk_onClick;
    this.view.btnEnableOtpOk.onClick = this.btnEnableOtpOk_onClick;
    this.view.btnEnableOtpCancel.onClick = this.btnEnableOtpCancel_onClick;
    this.view.MobileApproveSDK.secureCodeSuccess = this.secureCodeSuccess;
    this.view.MobileApproveSDK.secureCodeFailure = this.secureCodeFailure;
    this.view.MobileApproveSDK.updatePasswordSuccess = this.updatePasswordSuccess;
    this.view.MobileApproveSDK.updatePasswordFailure = this.updatePasswordFailure;
    this.view.MobileApproveSDK.onUpdatePasswordCB = this.onUpdatePasswordCB;
    this.view.btnPinConfirm.onClick = this.btnPinConfirm;
    this.view.flxFooterMenuItems.setVisibility(true);
    this.view.tbxOtpEnterPin.onTouchStart = source =>{
                                 this.view.lblEnterPinError.setVisibility(false);};
    this.view.flxSecureCodeOpaque.onTouchStart = source =>{};
    this.view.btnYesScannerAlert.onClick = this.btnYesScannerAlert_onClick;
    this.view.btnNoScannerAlert.onClick = this.btnNoScannerAlert_onClick;
    this.view.flxScannerAlertUI.setVisibility(false);
    this.view.flxScannerOpaqueBG.setVisibility(false);
    this.view.flxScannerOpaqueBG.onTouchStart = source =>{};
    this.view.btnLogin.onClick = ()=> {
      let navigateToForm = new kony.mvc.Navigation("frmStart");
      let username = this.username;
      let intent = {
          "username" : username
        }
      navigateToForm.navigate(intent);
    }
  },
  
  flxOfflineTS_onClick : function(){
    let navigateToForm = new kony.mvc.Navigation("frmTransfer");
    var username=this.username;
    var navObj = {
      "username" : username,
      "mode" : "OTP"
    }
    navigateToForm.navigate(navObj);
  },
  scanQR_onClick : function(){
    let networkStatus = this.checkIfNetworkIsAvailable();
    if(networkStatus === true){
      let navigateToForm = new kony.mvc.Navigation("frmScanQR");
      var username=this.username;
      var navObj = {
        "username" : username,
        "mode" : "OTP"
      }
      navigateToForm.navigate(navObj);
    }else{
      this.scannerAlertHandlerUI(this.Constants.ERROR_INTERNET_CONNECTION);
    }
  },
  flxPasswordReset : function(){
     this.resetUpdatePasswordUI();
     this.showUpdatePINUI(true);
  },
  //SecureCode For PreLogin
   secureCode_onClick : function(){
    kony.print("ApproveSDK --> Inside secureCode_onClick");
    this.view.flxSecureCodePin.setVisibility(true);
    this.view.flxEnableSecureCode.setVisibility(true);
    this.view.MobileApproveSDK.getSecureCode("",this.username);
  },
  btnEnableOtpCancel_onClick : function(){
    this.view.flxSecureCodePin.setVisibility(false);
    this.view.flxEnableSecureCode.setVisibility(false);
    this.view.tbxOtpEnterPin.text = "";
  },
 btnSecureCodeConfirmOk_onClick : function(){
    this.resetSecureCodeUI();
  },
    btnEnableOtpOk_onClick : function(){
    let pin = this.view.tbxOtpEnterPin.text;
      //alert(pin);
    if(!pin || pin ===""){
      this.view.lblEnterPinError.setVisibility(true);
      this.view.lblEnterPinError.text = this.Constants.ERROR_PIN_NOT_ENTERED; 
       this.view.tbxOtpEnterPin.text = "";
      return;
    }
    this.view.flxLoading.setVisibility(true);
    this.view.tbxOtpEnterPin.text = "";
    this.view.MobileApproveSDK.getSecureCode(pin,this.username);
  },
 secureCodeSuccess : function(otp){
    this.view.lblSecureCodeText.text = otp;
    this.view.lblEnterPinError.setVisibility(false);
    this.view.flxSecureCodeConfirmation.setVisibility(true);
    this.view.flxLoading.setVisibility(false);
   	let randomTimer = Math.floor(Math.random()*1000);
    this.securecodetimer = `securecodetimer${randomTimer}`;
    kony.timer.schedule(this.securecodetimer,()=> this.timerFun(this.interval--), 1, true);
    this.view.flxEnableSecureCode.setVisibility(false);
  },
 secureCodeFailure : function(exceptionType,message){
   kony.print(`ApproveSDK --> Inside secureCodeFailure with exceptionType: ${exceptionType} and message: ${message}`);
    this.view.flxLoading.setVisibility(false);
    if( exceptionType == "AuthenticationException"  || exceptionType == "InvalidPasswordException"){
        this.view.lblEnterPinError.setVisibility(true);
        this.view.lblEnterPinError.text= this.Constants.PIN_INCORRECT;
        kony.print("ApproveSDK ---> Authentication Exception")
        this.view.forceLayout();
    }
    if(exceptionType == "PasswordExpiredException"){
        kony.print(`ApproveSDK --> Inside secureCodeFailure PasswordExpiredException`);
        this.passwordExpire_atlogin = true;
        this.resetPassword = "true";
        this.view.flxSecureCodePin.setVisibility(false);
        this.view.flxFooterMenuItems.setVisibility(false);
        this.view.MobileApproveSDK.setVisibility(true);
        this.view.MobileApproveSDK.changeUIMode("UpdatePassword");
        this.view.forceLayout();
     }
  },
  timerFun : function(sec){   
        if(sec === 0){
          this.interval = 59;
          this.resetSecureCodeUI();          
        }
        var text = sec < 10 ? `0${sec}`:`${sec}`;
        let str = kony.i18n.getLocalizedString("i18n.hid.mb.fundTransfer.codeDisplayCountdown");
        str = str.replace("${text}", text);
        this.view.lblSecureCodeTimeout.text = str;
  },
  resetSecureCodeUI : function(){
    this.view.flxSecureCodePin.setVisibility(false);
    this.view.flxSecureCodeConfirmation.setVisibility(false);
    this.view.flxEnableSecureCode.setVisibility(false);
    this.view.lblSecureCodeText.text = "";
    this.view.tbxOtpEnterPin.text = "";
    try{
      kony.timer.cancel(this.securecodetimer);
    }catch(e){
      //Don't do anything
    }   
    this.interval = 59;
    let str = kony.i18n.getLocalizedString("i18n.hid.mb.fundTransfer.codeDisplayCountdown");
    str = str.replace("${text}", this.interval);
    this.view.lblSecureCodeTimeout.text = str;
  },
  // checks for internet availability
  checkIfNetworkIsAvailable : function() {
    var options = {
      "requestWithPermission" : true
    };
    return kony.net.isNetworkAvailable(constants.NETWORK_TYPE_ANY, options);
  },
  scannerAlertHandler : function(resp){
    kony.print("ScanLib --> Inside scannerAlertHandler");
    if(resp){
      this.scanQR_onClick();
    } else {
      try{
        this.view.lblScannerAlertMessage.text = "";
        this.view.flxScannerAlertUI.setVisibility(false);
        this.view.flxScannerOpaqueBG.setVisibility(false);
      } catch(err){
        kony.print("Error while going back to pre-login: "+err);
      }   
    }       
  },
  //Methods below are for handling custom alert
  scannerAlertHandlerUI : function(message){
    kony.print("ScanLib --> Inside scannerAlertHandlerUI");
    this.view.lblScannerAlertMessage.text = message;
    this.view.flxScannerAlertUI.setVisibility(true);
    this.view.flxScannerOpaqueBG.setVisibility(true);
  },
  btnYesScannerAlert_onClick : function(){
    this.view.lblScannerAlertMessage.text = "";
    this.view.flxScannerAlertUI.setVisibility(false);
    this.view.flxScannerOpaqueBG.setVisibility(false);
    this.scannerAlertHandler(true);
  },
  btnNoScannerAlert_onClick : function(){
    this.view.lblScannerAlertMessage.text = "";
    this.view.flxScannerAlertUI.setVisibility(false);
    this.view.flxScannerOpaqueBG.setVisibility(false);
    this.scannerAlertHandler(false);
  },
  updatePasswordSuccess : function(){
     this.view.flxUpdatePassword.setVisibility(true);
     this.view.flxMainUpdatePwd.setVisibility(false);
     this.view.flxUpdatePwdSuccess.setVisibility(true);
     this.view.flxLoading.setVisibility(false);
     this.view.forceLayout();
     let randomTimer = Math.floor(Math.random()*1000);
     this.updatePinTimer = `updatePinTimer${randomTimer}`;
     kony.timer.schedule(this.updatePinTimer,()=> this.showUpdatePINUI(false),2,false);
  },  
  updatePasswordFailure : function(exception,message){
     if(exception == "AuthenticationException"){
       message = kony.i18n.getLocalizedString("i18n.hid.mb.approveNotification.incorrectPin");
     }
     this.showUpdatePINError(true,message);
     this.view.flxLoading.setVisibility(false);
  },
  showUpdatePINUI : function(visible){
     this.view.flxUpdatePassword.setVisibility(visible);
     this.view.forceLayout();
  },
  showUpdatePINError : function(visible,msg = ""){
    this.view.lblErrorPasswordPR.text  = msg;
    this.view.flxErrorPwdPR.setVisibility(visible);
    this.view.forceLayout();
  },
  resetUpdatePasswordUI : function(){
    this.view.tbxCurrentPIN.text = "";
    this.view.tbxNewPIN.text = "";
    this.view.tbxConfirmUpdPwd.text = "";
    this.showUpdatePINError(false);
    this.view.flxMainUpdatePwd.setVisibility(true);
    this.view.flxUpdatePwdSuccess.setVisibility(false);
  },
  onUpdatePasswordCB: function(response){
//     this.checkExpiryDays(0);
    if(response === "success"){
      this.view.MobileApproveSDK.setVisibility(false);
      this.view.lblPinResetConfirmation.text = sdkConstants.PIN_SUCCESS;
      this.view.flxPinReset.setVisibility(true);
    } else if(response === "error") {
      this.view.onDeviceBack = () => {
        this.view.MobileApproveSDK.setVisibility(false);
      };

    } else if(response === "invalidPassword"){ 
      this.view.onDeviceBack = () => {
        this.view.MobileApproveSDK.setVisibility(false);
      };
    } else {
      this.view.onDeviceBack = () => {
        this.view.MobileApproveSDK.setVisibility(false);
      };
    }
    this.view.forceLayout();
  },
  btnPinConfirm : function(){
    this.view.flxPinReset.setVisibility(false);
  },
  /*
  Scan And Approve login flow
  */
  scanQRForApprove_onClick : function(){
    let networkStatus = this.checkIfNetworkIsAvailable();
    if(networkStatus === true){
      let navigateToForm = new kony.mvc.Navigation("frmScanQRForApprove");
      var username=this.username;
      var navObj = {
        "username" : username,
        "mode" : "OTP",
        "form" : "frmPreLoginDashboard",
      }
      navigateToForm.navigate(navObj);
    }else{
      this.scannerAlertHandlerUI(this.Constants.ERROR_INTERNET_CONNECTION);
    }
  },
});