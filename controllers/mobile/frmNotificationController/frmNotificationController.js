define({ 

    preShow : function(){
     // alert("Inside Notification preshow");
      if(sdkNotificationManager){
        sdkNotificationManager.showOfflineNotification();
        //gblAppBackground = true;
      }
      else{
        alert("SDKManagerNotFound");
      }
    }

 });