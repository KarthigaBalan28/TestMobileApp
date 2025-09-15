/*
    This is an auto generated file and any modifications to it may result in corrupted data.
*/
define([], function() {
	var mappings = {
		"active": "active",
		"authError": "authError",
		"authenticatorType": "authenticatorType",
		"username": "username",
		"status": "status",
		"userId": "userId",
	};

	Object.freeze(mappings);

	var typings = {
		"active": "boolean",
		"authError": "string",
		"authenticatorType": "string",
		"username": "string",
		"status": "boolean",
		"userId": "string",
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
		tableName: "CreateUser"
	};

	Object.freeze(config);

	return config;
})