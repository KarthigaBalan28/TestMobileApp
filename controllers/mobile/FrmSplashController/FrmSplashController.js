define({ 
  preShow : function(){
    /* Multi Login flow: 
    1. Uncomment the below 2 lines*/
    this.view.MobileApproveSDK.onSuccessCB = this.onSuccessCB;
    this.view.MobileApproveSDK.onLoginFlow = this.onLoginFlow;
    
    this.view.onDeviceBack = ()=> {
      //do Nothing
    };
  },
  postShow : function(){
    kony.print("ApproveSDK ---> splash PostShow");
    let splashtimer = Math.floor(Math.random()*1000);
    let timername = `splashtimer${splashtimer}`;
    kony.print(`ApproveSDK ---> splash timername: ${timername}`);
    kony.timer.schedule(timername,this.navigateToMain, 1 , false);
  },
  navigateToMain : function(){
    kony.print(`ApproveSDK --> Notification flow: ${gblNotificationFlow}`);
    if(gblNotificationFlow){
      let navigateToForm = new kony.mvc.Navigation("frmNotification");
      navigateToForm.navigate();
      return;
    }
    let flowString = this.view.MobileApproveSDK.getLoginFLowPublic();
    if(flowString == "Register"){
        //Activation Flow
        let navigateToForm = new kony.mvc.Navigation("frmStart");
        navigateToForm.navigate();
        return;
      }
      let contentArray = flowString.split(",");
      let flow = contentArray[0];
      if(flow == "SingleLogin"){
        //SingleUser Login
        let username = contentArray[1];
        let navigateToForm = new kony.mvc.Navigation("frmPreLoginDashboard");
        let intent = {
          "username" : username
        }
        navigateToForm.navigate(intent);
      }
      if(flow == "MultiLogin"){
       /* Multi Login flow
       1. Uncomment the 2 lines*/
       this.view.MobileApproveSDK.isVisible = true;
       this.view.MobileApproveSDK.initiate();
      }
  },
  /*
   Multi Login Flow:
   1. Uncomment the below 2 functions*/
  onSuccessCB : function(){
   var frmAccounts = new kony.mvc.Navigation("frmBankDashboard");
   var username = this.view.MobileApproveSDK.getUsername();
   var navObj = {
     "username" : username
   }
   frmAccounts.navigate(navObj);
 },
 
 onLoginFlow : function(){
    this.view.onDeviceBack = () =>{
       kony.application.exit();
    }
 }
});