/*
    This is an auto generated file and any modifications to it may result in corrupted data.
*/
define([], function() {
	var mappings = {
		"authenticatorType": "authenticatorType",
		"authError": "authError",
		"username": "username",
		"password": "password",
		"status": "status",
		"userId": "userId",
		"active": "active",
	};

	Object.freeze(mappings);

	var typings = {
		"authenticatorType": "string",
		"authError": "string",
		"username": "string",
		"password": "string",
		"status": "boolean",
		"userId": "string",
		"active": "string",
	}

	Object.freeze(typings);

	var primaryKeys = [
					"userId",
	];

	Object.freeze(primaryKeys);

	var config = {
		mappings: mappings,
		typings: typings,
		primaryKeys: primaryKeys,
		serviceName: "IDVOnboarding",
		tableName: "SendOtpToUser"
	};

	Object.freeze(config);

	return config;
})