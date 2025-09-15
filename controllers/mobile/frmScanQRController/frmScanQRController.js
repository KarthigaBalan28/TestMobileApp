define({ 
  username : "",
  password : "",
  mode : "",
  interval : 59,
  pwdMinLength : 5,
  pwdMinDiffChar : 5,
  pwdNotSequence : "true",
  pwdMaxLength : 100,
  pwdNotUserAttribute : "true",
  timer: 'timer',
  contexts : ["QRCodeMainUI","SecureCodePin","UpdatePassword","ScannerAlertUI"],
  // form constants
  frmConstants : {
    PIN_INCORRECT : kony.i18n.getLocalizedString("i18n.hid.mb.approveNotification.incorrectPin"),
    ERROR_PIN_NOT_ENTERED : kony.i18n.getLocalizedString("i18n.hid.mb.activation.enterPin"),
    ERROR_INTERNET_CONNECTION : kony.i18n.getLocalizedString("i18n.hid.mb.activation.internetOfflineRetry"),
    ERROR_INVALID_QR_CODE : kony.i18n.getLocalizedString("i18n.hid.mb.activation.invalidQrCode"),
    ENABLE_PERMISSION : kony.i18n.getLocalizedString("i18n.hid.mb.activation.permissionPrompt"),
    ERROR_PWD_NOT_ENTERED : kony.i18n.getLocalizedString("i18n.hid.mb.approveNotification.enterPin"),
    ERROR_NEW_PWD_NOT_ENTERED : kony.i18n.getLocalizedString("i18n.hid.mb.approveNotification.enterNewPin"),
    ERROR_CNF_PWD : kony.i18n.getLocalizedString("i18n.hid.mb.approveNotification.confirmNewPin"),
    ERROR_PWD_NOT_MATCH : kony.i18n.getLocalizedString("i18n.hid.mb.approveNotification.pinMismatch"),
    ERROR_PWD_MATCH : kony.i18n.getLocalizedString("i18n.hid.mb.approveNotification.newPinSameAsOld"),
    ERROR_PWD_NO_ALPHA : kony.i18n.getLocalizedString("i18n.hid.mb.activation.pinOnlyNumbers"),
    ERROR_LENGTH_MIN : kony.i18n.getLocalizedString("i18n.hid.mb.fundTransfer.pinMinLength"),
    ERROR_LENGTH_MAX : kony.i18n.getLocalizedString("i18n.hid.mb.fundTransfer.pinMaxLength"),
    ERROR_PWD_MIN_NUM : kony.i18n.getLocalizedString("i18n.hid.mb.fundTransfer.pinMinDigits"),
    ERROR_PWD_MAX_NUM : kony.i18n.getLocalizedString("i18n.hid.mb.fundTransfer.pinMaxDigits"),
    ERROR_PWD_MIN_ALPHA : kony.i18n.getLocalizedString("i18n.hid.mb.fundTransfer.passwordMinLetters"),
    ERROR_PWD_MAX_ALPHA : kony.i18n.getLocalizedString("i18n.hid.mb.fundTransfer.passwordMaxLetters"),
    ERROR_PWD_MIN_UPPER : kony.i18n.getLocalizedString("i18n.hid.mb.fundTransfer.passwordMinUppercase"),
    ERROR_PWD_MAX_UPPER : kony.i18n.getLocalizedString("i18n.hid.mb.fundTransfer.passwordMaxUppercase"),
    ERROR_PWD_MIN_LOWER : kony.i18n.getLocalizedString("i18n.hid.mb.fundTransfer.passwordMinLowercase"),
    ERROR_PWD_MAX_LOWER : kony.i18n.getLocalizedString("i18n.hid.mb.fundTransfer.passwordMaxLowercase"),  
    ERROR_PWD_MIN_SPL : kony.i18n.getLocalizedString("i18n.hid.mb.fundTransfer.passwordMinSpecialChars"),
    ERROR_PWD_MAX_SPL : kony.i18n.getLocalizedString("i18n.hid.mb.fundTransfer.passwordMaxSpecialChars"),
  },
  preShow : function(){
    // barcodeqrscanner component callbacks
    this.view.barcodeqrscanner.errorCallback = this.errorCallback;
    this.view.barcodeqrscanner.afterScan = this.afterScan;
    this.view.barcodeqrscanner.onClickClose = this.onClickClose;
    // TransactionSigningMobileSDK component callbacks
    this.view.TransactionSigningMobileSDK.onPasswordPrompt = this.pwdPromtCallback;
    this.view.TransactionSigningMobileSDK.signTransactionSuccess = this.signTransactionSuccess;
    this.view.TransactionSigningMobileSDK.signTransactionFailure = this.signTransactionFailure; 
    this.view.TransactionSigningMobileSDK.passwordUpdateSuccess = this.SCB_passwordUpdate;
    this.view.TransactionSigningMobileSDK.passwordUpdateError = this.FCB_passwordUpdate;
    this.view.TransactionSigningMobileSDK.onNotifyPassword = this.onNotifyPassword;
     
    // UI manipulation and event handling
    this.view.btnUpdatePIN.onClick = this.btnUpdatePIN_onClick;
    this.view.btnPasswordSubmit.onClick = this.btnPasswordSubmit_onClick;
    this.view.btnSecureCodeConfirmOk.onClick = this.btnSecureCodeConfirmOk_onClick;
    this.view.Demoheader.imgLogout.onTouchStart = this.navigateToDashBoard;
    this.view.flxQRCodeMainUI.setVisibility(true);
    this.view.btnYesScannerAlert.onClick = this.btnYesScannerAlert_onClick;
    this.view.btnNoScannerAlert.onClick = this.btnNoScannerAlert_onClick;
    this.resetSecureCodeUI();
    this.resetUpdatePasswordUI();
    this.view.flxUpdatePassword.setVisibility(false);
    this.view.flxScannerAlertUI.setVisibility(false);
    this.view.flxLoading.setVisibility(false);
    this.view.flxMainUpdatePwd.onTouchEnd = source => {       
    };
    this.view.flxOpaqueUpdatePassword.onTouchEnd = source => {
      if(this.view.flxLoading.isVisible == false){
        this.view.flxUpdatePassword.setVisibility(false);
      }
    }
    // onDeviceBack event handling
    this.view.onDeviceBack = () => {
        this.navigateToDashBoard();
    };
  },
  // handles onNavigate event on the form
  onNavigate : function(intent){
    if(intent){
      this.username = intent.username;
      this.mode = intent.mode;
      this.isPostLogin = (intent.isPostLogin) ? intent.isPostLogin : false;
      kony.print("username: "+this.username);
      kony.print("mode: "+this.mode);
      this.view.TransactionSigningMobileSDK.username = this.username;
      this.view.TransactionSigningMobileSDK.mode = this.mode;
    }
    try{
      this.startScanner();
    }catch(e){
      kony.print("ApproveSDK ---> Error while starting the scanner: "+e);
      this.errorCallback(e);
    }
  }, 
  // to start scanner on the form
  startScanner : function(){
    kony.print("ApproveSDK ---> Inside startScanner");
    let networkStatus = this.checkIfNetworkIsAvailable();
    if(networkStatus === true){
      this.permissionCheck();
    } else {      
      this.scannerAlertHandlerUI(this.frmConstants.ERROR_INTERNET_CONNECTION);
    }
  },
  permissionCheck : function(){
    var permission = kony.application.checkPermission(kony.os.RESOURCE_CAMERA);
    kony.print("ApproveSDK ---> permission status :"+ permission.status);
    kony.print("ApproveSDK ---> can request permission :"+ permission.canRequestPermission);
    if(permission.status === kony.application.PERMISSION_DENIED){
      kony.print("ApproveSDK ---> permission denied");
      if(permission.canRequestPermission){
        kony.application.requestPermission(kony.os.RESOURCE_CAMERA, this.permissionStatusCallback);
      } else {
        this.scannerAlertHandlerUI(this.frmConstants.ENABLE_PERMISSION);
      }
    } else if(permission.status === kony.application.PERMISSION_GRANTED){
      kony.print("ApproveSDK ---> permission granted");
      this.view.barcodeqrscanner.renderScan(this);
     }
  },
  permissionStatusCallback : function(response){
    kony.print("ApproveSDK ---> Inside permissionStatusCallback");
    if(response.status === kony.application.PERMISSION_GRANTED){
      kony.print("ApproveSDK ---> permission granted");
      this.startScanner();        
    } else {
      this.scannerAlertHandlerUI(this.frmConstants.ENABLE_PERMISSION);
    }
  },
  // handles permissionAlertHandler callback from barcodeqrscanner component
  permissionAlertHandler : function(resp){
    kony.print("ApproveSDK ---> Inside permissionAlertHandler");
    if(resp){
        kony.application.openApplicationSettings();
      } else {
        this.navigateToDashBoard();
      }
    },
  // handles afterScan callback from barcodeqrscanner component
  afterScan : function(result){
    var content = result;
    kony.print("ApproveSDK ---> Inside afterScan Callback method with result: "+content);
    kony.print("ApproveSDK ---> content type: "+typeof content);
    if(content.includes("data")){
      var contentObj = JSON.parse(content);
      var signContent = contentObj.data;
      kony.print("ApproveSDK ---> signContent: "+JSON.stringify(signContent));
      if(signContent !== undefined){
        let networkStatus = this.checkIfNetworkIsAvailable();
        if(networkStatus === true){
          this.view.flxLoading.setVisibility(true);
          this.view.TransactionSigningMobileSDK.signTransaction(signContent);        
        } else {
            this.scannerAlertHandlerUI(this.frmConstants.ERROR_INTERNET_CONNECTION);
        }                     			
      }
     } else {     
        this.scannerAlertHandlerUI(this.frmConstants.ERROR_INVALID_QR_CODE);
     }         
  },
  //handles onPasswordPrompt callback from TransactionSigning component
  pwdPromtCallback : function(eventType,eventCode){
    kony.print("ApproveSDK ---> Inside pwdPromtCallback");
    this.view.txtEnterPin.text = "";
    this.view.flxLoading.setVisibility(false);
    if(eventCode === "5000"){      
      this.contextSwitch("SecureCodePin");
    }
    if(eventCode === "5001"){
      this.showPwdPromptError(true, this.frmConstants.PIN_INCORRECT);
    }
    if(eventCode == "5002"){
      // call Update Password flex.
      this.contextSwitch("UpdatePassword");        
    }
    this.view.forceLayout();
  },
   ////////   Update Password method called here .............
  btnUpdatePIN_onClick : function(){
    kony.print("ApproveSDK ---> btnUpdatePIN_onClick");
    this.showErrorPassword(false, "");
    this.view.flxLoading.setVisibility(true);
    if(!this.passwordPolicy){
      kony.print("ApproveSDK ---> Fetching getPasswordPolicy");
      var policy = this.view.TransactionSigningMobileSDK.getPasswordPolicy();
      if(policy){
        this.passwordPolicy = JSON.parse(policy) || {};  
      }
    }
    let oldPwd = this.view.tbxCurrentPIN.text;
    let newPwd = this.view.tbxNewPIN.text;
    let cnfPwd = this.view.tbxConfirmUpdPwd.text;
    
    if(oldPwd == "" || oldPwd == " " || oldPwd == undefined || oldPwd === null){
      let error = this.frmConstants.ERROR_PWD_NOT_ENTERED;
      this.showErrorPassword(true,error);
      return;
    }if(newPwd == "" || newPwd == " " || newPwd == undefined || newPwd === null){
      let error = this.frmConstants.ERROR_NEW_PWD_NOT_ENTERED;
      this.showErrorPassword(true,error);
      return;
    }if(cnfPwd == "" || cnfPwd == " " || cnfPwd == undefined || cnfPwd === null){
      let error = this.frmConstants.ERROR_CNF_PWD;
      this.showErrorPassword(true,error);
      return;
    }
    if(oldPwd == newPwd ){ 
        let error = this.frmConstants.ERROR_PWD_MATCH;
        this.showErrorPassword(true,error);
        return;
      }
    if(newPwd != cnfPwd){
      let error = this.frmConstants.ERROR_PWD_NOT_MATCH;
      this.showErrorPassword(true,error);
      return;
    }
    this.password = newPwd;

    kony.print("ApproveSDK ---> passwordpolicy status: "+this.checkPasswordPolicy(newPwd));
    if(this.checkPasswordPolicy(newPwd)){      
      kony.print("ApproveSDK ---> Updating my Password");
      this.view.TransactionSigningMobileSDK.updatePassword(oldPwd,newPwd);
    }
  },    
  resetUpdatePasswordUI : function(){
    this.view.tbxCurrentPIN.text = "";
    this.view.tbxNewPIN.text = "";
    this.view.tbxConfirmUpdPwd.text = "";
    this.showErrorPassword(false);
    this.view.flxMainUpdatePwd.setVisibility(true);
    this.view.flxUpdatePwdSuccess.setVisibility(false);
  },
  showErrorPassword : function(visible,msg = ""){
    this.view.lblErrorPasswordPR.text  = msg;
    this.view.flxErrorPwdPR.setVisibility(visible);
    this.view.flxLoading.setVisibility(false);
    this.view.forceLayout();
  },
  //  Validate Password method called here .............
  btnPasswordSubmit_onClick : function(){
    kony.print("ApproveSDK --> Inside btnPasswordSubmit_onClick");
    let PIN = this.view.txtEnterPin.text;
    if(PIN === "" || PIN === null){
      this.showPwdPromptError(true, this.frmConstants.ERROR_PIN_NOT_ENTERED);
      return;
    }
    this.view.TransactionSigningMobileSDK.validatePassword(PIN);
    this.view.flxLoading.setVisibility(true);
  }, 
  btnSecureCodeConfirmOk_onClick : function(){
    this.navigateToDashBoard();
  },
  onNotifyPassword : function(){
      kony.print("ApproveSDK ---> FundTransfer onNotifyPassword ");
      this.contextSwitch("SecureCodePin");
    },
  SCB_passwordUpdate : function(){
      this.view.flxLoading.setVisibility(false);
      this.view.TransactionSigningMobileSDK.validatePassword(this.password);
    }, 

  FCB_passwordUpdate : function(eventType,message){
      kony.print(`ApproveSDK --> In FCB_passwordUpdate with eventType: ${eventType} and eventCode: ${message}`);
      this.view.flxLoading.setVisibility(false);
      let error = this.frmConstants.PIN_INCORRECT;
      this.showErrorPassword(true,error);
    },
  // handles signTransactionSuccess callback from TransactionSigning component
  signTransactionSuccess : function(otp){
    kony.print("ApproveSDK ---> Inside signTransactionSuccess");
    this.contextSwitch("SecureCodePin");
//     this.view.flxQRCodeMainUI.setVisibility(false);
    this.view.lblSecureCodeText.text = otp;
//     this.view.flxSecureCodePin.setVisibility(true);
    this.view.flxPasswordPrompt.setVisibility(false);
    this.view.flxSecureCodeConfirmation.setVisibility(true);
    this.view.flxLoading.setVisibility(false);
    let randomTimer = Math.floor(Math.random()*1000);
    this.timer = `timer${randomTimer}`;
    kony.timer.schedule(this.timer,()=> this.timerFun(this.interval--), 1, true);
  },
  // handles signTransactionFailure callback from TransactionSigning component
  signTransactionFailure : function(exception,message){
    kony.print("ApproveSDK ---> Inside signTransactionFailure with error: "+JSON.stringify(message));
    this.view.flxLoading.setVisibility(false);
    this.showPwdPromptError(true,"Error while generating the OTP");
  },
  scannerAlertHandler : function(resp){
    kony.print("ApproveSDK ---> Inside scannerAlertHandler");
    if(resp){
      this.startScanner();
    } else {
      try{
        this.navigateToDashBoard();
      } catch(err){
        kony.print("Error while closing the app: "+err);
      }
    }  
  },
  errorHandler : function(resp){
    kony.print("ApproveSDK ---> Inside errorHandler");
    if(resp){
      this.startScanner();
    } else {
      try{
        this.navigateToDashBoard();
      } catch(err){
        kony.print("Error while redirecting to pre-login screen: "+err);
      }
    }  
  },
  // handles error callback from barcodeqrscanner component
  errorCallback : function(error){
    kony.print("ApproveSDK ---> Inside errorCallback: "+JSON.stringify(error));
    if(this.isEmpty(error)){
      kony.print("ApproveSDK ---> Inside error isEmpty: true ");
      this.errorHandler(true);
    }else{
      this.scannerAlertHandlerUI("Please click yes to continue..");
    }    
  },
  onClickClose : function(){
    try{
        this.navigateToDashBoard();
      } catch(err){
        kony.print("ApproveSDK ---> Error while redirecting to pre-login screen: "+err);
      }
  },
  navigateToDashBoard : function(){
    kony.print("ApproveSDK ---> Inside navigateToDashBoard");
    var username = this.username;
    var intent = {
      "username" : username
    };  
    let form = (this.isPostLogin !== true) ? "frmPreLoginDashboard" : "frmBankDashboard";
    var dashboard = new kony.mvc.Navigation(form);
    this.resetSecureCodeUI();
    this.resetUpdatePasswordUI();
    dashboard.navigate(intent);
  },
  timerFun : function(sec){   
    if(sec === 0){
      this.interval = 59;
      this.resetSecureCodeUI(); 
      this.navigateToDashBoard();
    }
    var text = sec < 10 ? `0${sec}`:`${sec}`;
    let str = kony.i18n.getLocalizedString("i18n.hid.mb.fundTransfer.codeDisplayCountdown");
    str = str.replace("${text}", text);
    this.view.lblSecureCodeTimeout.text = str;
  },
  resetSecureCodeUI : function(){
    this.view.flxSecureCodePin.setVisibility(false);
    this.view.flxPasswordPrompt.setVisibility(true);
    this.view.flxSecureCodeConfirmation.setVisibility(false);
    this.view.lblSecureCodeText.text = "";
    this.showPwdPromptError(false,"");
    try{
      kony.timer.cancel(this.timer);
    }catch(e){
      //Don't do anything
    }
    this.interval = 59;
    let str = kony.i18n.getLocalizedString("i18n.hid.mb.fundTransfer.codeDisplayCountdown");
    str = str.replace("${text}", this.interval);
    this.view.lblSecureCodeTimeout.text = str;
  },
  // PasswordPrompt error message display
  showPwdPromptError : function(visible, message){
    if(visible){
      this.view.lblTransferError.text = message;   
    }
    this.view.lblTransferError.setVisibility(visible);
  },
  //Checking for platform is Android
  isAndroid : function(){
    var deviceInfo = kony.os.deviceInfo();
    return deviceInfo.name.toLowerCase() === 'android';
  },
  isEmpty : function(obj) {
    if(obj === undefined || obj === null){
      return true;
    }
    return JSON.stringify(obj) === JSON.stringify({});
  },
  // Generic Kony UI alert creation
  konyAlertUI(alertHandler,message) {
    let basicConfig = {
      alertType : constants.ALERT_TYPE_CONFIRMATION,
      message : message,
      alertHandler : alertHandler
    };
    let pspConfig = {
      "contentAlignment": constants.ALERT_CONTENT_ALIGN_CENTER
    };
    kony.ui.Alert(basicConfig, pspConfig);               
  },
  //Methods below are for handling custom alert
  scannerAlertHandlerUI : function(message){
    kony.print("ApproveSDK ---> Inside scannerAlertHandlerUI");
    this.view.lblScannerAlertMessage.text = message;
    this.view.flxScannerAlertUI.setVisibility(true);
    this.view.forceLayout();
  },
  btnYesScannerAlert_onClick : function(){
    let message = this.view.lblScannerAlertMessage.text;
    if(message === this.frmConstants.ENABLE_PERMISSION){
      this.view.lblScannerAlertMessage.text = "";
      this.view.flxScannerAlertUI.setVisibility(false);
      this.permissionAlertHandler(true);        
    }else{
      this.view.lblScannerAlertMessage.text = "";
      this.view.flxScannerAlertUI.setVisibility(false);
      this.scannerAlertHandler(true);
    }
  },
  btnNoScannerAlert_onClick : function(){
    let message = this.view.lblScannerAlertMessage.text;
    if(message === this.frmConstants.ENABLE_PERMISSION){
      this.view.lblScannerAlertMessage.text = "";
      this.view.flxScannerAlertUI.setVisibility(false);
      this.permissionAlertHandler(false);
    }else{
      this.view.lblScannerAlertMessage.text = "";
      this.view.flxScannerAlertUI.setVisibility(false);
      this.scannerAlertHandler(false);
    }      
  },
  contextSwitch : function(context){
      for(let i of this.contexts){
        this.view[`flx${i}`].setVisibility(i === context);
      }
    },
  checkPasswordPolicy : function(pwd){
    kony.print("ApproveSDK ---> inside checkPasswordPolicy "+pwd);
    if(this.passwordPolicy.hasOwnProperty("minAlpha") && +this.passwordPolicy.minAlpha === 0){
      return this.checkPinPolicy(pwd);
    }
    let noOfAlpha = this.countAlphacountAlphabets(pwd);
    let noOfNumeric = this.countNumeric(pwd);
    let noOfLowerCase = this.countLowerCase(pwd);
    let noOfUpperCase = this.countUpperCase(pwd);
    let noOfSpl = this.countSplCharacter(pwd);
    if(this.passwordPolicy.hasOwnProperty("minLength") && pwd.length < +this.passwordPolicy.minLength){
      let error = this.frmConstants.ERROR_PWD_MIN_SPL.replace(/#/,this.passwordPolicy.minLength );
      this.showErrorPassword(true,error);
      return false;
    }
    if(this.passwordPolicy.hasOwnProperty("maxLength") && pwd.length > +this.passwordPolicy.maxLength){
      let error = this.frmConstants.ERROR_LENGTH_MAX.replace(/#/,this.passwordPolicy.maxLength );
      this.showErrorPassword(true,error);
      return false;
    }
    if(this.passwordPolicy.hasOwnProperty("minAlpha") && noOfAlpha < +this.passwordPolicy.minAlpha){
      let error = this.frmConstants.ERROR_PWD_MIN_ALPHA.replace(/#/,this.passwordPolicy.minAlpha );
      this.showErrorPassword(true,error);
      return false;
    }
    if(this.passwordPolicy.hasOwnProperty("maxAlpha") && noOfAlpha > +this.passwordPolicy.maxAlpha){
      let error = this.frmConstants.ERROR_PWD_MAX_ALPHA.replace(/#/,this.passwordPolicy.maxAlpha );
      this.showErrorPassword(true,error);
      return false;
    }
    if(this.passwordPolicy.hasOwnProperty("minNumeric") && noOfNumeric < +this.passwordPolicy.minNumeric){
      let error = this.frmConstants.ERROR_PWD_MIN_NUM.replace(/#/,this.passwordPolicy.minNumeric );
      this.showErrorPassword(true,error);
      return false;
    }
    if(this.passwordPolicy.hasOwnProperty("maxNumeric") && noOfNumeric > +this.passwordPolicy.maxNumeric){
      let error = this.frmConstants.ERROR_PWD_MAX_NUM.replace(/#/,this.passwordPolicy.maxNumeric );
      this.showErrorPassword(true,error);
      return false;
    }
    if(this.passwordPolicy.hasOwnProperty("minUpperCase") && noOfUpperCase < +this.passwordPolicy.minUpperCase){
      let error = this.frmConstants.ERROR_PWD_MIN_UPPER.replace(/#/,this.passwordPolicy.minUpperCase );
      this.showErrorPassword(true,error);
      return false;
    }
    if(this.passwordPolicy.hasOwnProperty("maxUpperCase") && noOfUpperCase > +this.passwordPolicy.maxUpperCase){
      let error = this.frmConstants.ERROR_PWD_MAX_UPPER.replace(/#/,this.passwordPolicy.maxUpperCase );
      this.showErrorPassword(true,error);
      return false;
    }
    if(this.passwordPolicy.hasOwnProperty("minLowerCase") && noOfLowerCase < +this.passwordPolicy.minLowerCase){
      let error = this.frmConstants.ERROR_PWD_MIN_LOWER.replace(/#/,this.passwordPolicy.minLowerCase );
      this.showErrorPassword(true,error); 
      return false;
    }
    if(this.passwordPolicy.hasOwnProperty("maxLowerCase") &&  noOfLowerCase > +this.passwordPolicy.maxLowerCase){
      let error = this.frmConstants.ERROR_PWD_MAX_LOWER.replace(/#/,this.passwordPolicy.maxLowerCase );
      this.showErrorPassword(true,error); 
      return false;
    }
    if(this.passwordPolicy.hasOwnProperty("minSpl") && noOfSpl < +this.passwordPolicy.minSpl){
      let error = this.frmConstants.ERROR_PWD_MIN_SPL.replace(/#/,this.passwordPolicy.minSpl );
      this.showErrorPassword(true,error);
      return false;
    }
    if(this.passwordPolicy.hasOwnProperty("maxSpl") && noOfSpl > +this.passwordPolicy.maxSpl){
      let error = this.frmConstants.ERROR_PWD_MAX_SPL.replace(/#/,this.passwordPolicy.maxSpl );
      this.showErrorPassword(true,error);
      return false;
    }
  },
  checkPinPolicy : function(pin){
    kony.print("ApproveSDK ---> Inside checkPinPolicy method")
    let isSequencePresent = this.seqCheckPin(pin);
    //       alert(isSequencePresent);
    if(isNaN(pin)){
      let error = this.frmConstants.ERROR_PWD_NO_ALPHA;
      this.showErrorPassword(true,error);
      return false;
    }
    if(this.passwordPolicy.hasOwnProperty("minNumeric") && pin.length < +this.passwordPolicy.minNumeric){
      let error = this.frmConstants.ERROR_LENGTH_MIN_PIN.replace(/#/,this.passwordPolicy.minNumeric );
      this.showErrorPassword(true,error);
      return false;
    }
    if(this.passwordPolicy.hasOwnProperty("maxNumeric") && pin.length > +this.passwordPolicy.maxNumeric){
      let error = this.frmConstants.ERROR_LENGTH_MAX_PIN.replace(/#/,this.passwordPolicy.maxNumeric );
      this.showErrorPassword(true,error);
      return false;
    }      
    if((isSequencePresent)){
      let error = kony.i18n.getLocalizedString("i18n.hid.mb.approveNotification.noSequentialChars");
      this.showErrorPassword(true,error);
      return false;
    }
    return true;
  },
  countAlphabets : function(pwd){
    return  pwd.replace(/[^a-zA-Z]/g, '').length;
  },
  countNumeric : function(pwd){
    return  pwd.replace(/[^0-9]/g, '').length;
  },
  countUpperCase : function(pwd){
    return pwd.replace(/[^A-Z]/g,'').length;
  },
  countLowerCase : function(pwd){
    return pwd.replace(/[^a-z]/g,'').length;
  },
  countSplCharacter : function(pwd){
    return pwd.replace(/[a-zA-Z0-9]/g,'').length;
  },
  seqCheckPin: function(numberString) {
    if(this.sameSequence(numberString)){
      return true;
    }
    if(this.haveSequence(numberString)){
      return true;
    }
    return false;
  },
  sameSequence : function(s){
    let count = 0;
    let cur = 0;
    let prev = 0;
    let l = s.length;
    for(let i = 1;i < l;i++){
      cur = +s[i];
      prev = +s[i-1];
      if (cur-prev === 0){
        count += 1;
      }
      else{
        count = 0;
      }

      if (count === 3){
        return true;
      }
    }
    return false;
  },
  haveSequence : function(s){
    let l = s.length;
    let one = 0;
    let negativeone = 0;
    let cur = 0;
    let prev = 0;
    let currem = 0;
    let prevrem = 0;
    for(let i = 1;i < l; i ++){
      cur = +s[i];
      prev = +s[i-1];
      if(i < 4){
        if (cur - prev === 1){
          one += 1;
        }
        else if (cur - prev === -1){
          negativeone += 1;
        }
      }
      else{
        currem = +s[i-3];
        prevrem = +s[i-4];
        if (currem - prevrem === 1){
          one -= 1;
        }
        else if (currem - prevrem === -1){
          negativeone -= 1;
        }
        if (cur - prev === 1){
          one += 1;
        }
        else if (cur - prev === -1){
          negativeone += 1;
        }
      }
      if (one === 3 || negativeone === 3){
        return true;
      }
    }
    return false;
  },
  // checks for internet availability
  checkIfNetworkIsAvailable : function() {
    var options = {
      "requestWithPermission" : true
    };
    return kony.net.isNetworkAvailable(constants.NETWORK_TYPE_ANY, options);
  }
 });