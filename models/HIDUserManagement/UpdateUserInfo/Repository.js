define([], function(){
	var BaseRepository = kony.mvc.Data.BaseRepository;

	//Create the Repository Class
	function UpdateUserInfoRepository(modelDefinition, config, defaultAppMode, dataSourceFactory, injectedDataSource) {
		BaseRepository.call(this, modelDefinition, config, defaultAppMode, dataSourceFactory, injectedDataSource);
	};

	//Setting BaseRepository as Parent to this Repository
	UpdateUserInfoRepository.prototype = Object.create(BaseRepository.prototype);
	UpdateUserInfoRepository.prototype.constructor = UpdateUserInfoRepository;

	//For Operation 'updateUserMobile' with service id 'UpdateUserMobileNo1641'
	UpdateUserInfoRepository.prototype.updateUserMobile = function(params, onCompletion){
		return UpdateUserInfoRepository.prototype.customVerb('updateUserMobile', params, onCompletion);
	};

	return UpdateUserInfoRepository;
})