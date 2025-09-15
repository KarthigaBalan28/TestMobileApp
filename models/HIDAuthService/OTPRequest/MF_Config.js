/*
    This is an auto generated file and any modifications to it may result in corrupted data.
*/
define([], function() {
	var mappings = {
		"username": "username",
		"AuthenticationType": "AuthenticationType",
		"OTP_SENT": "OTP_SENT",
		"password": "password",
		"isPasswordRequired": "isPasswordRequired",
		"msgId": "msgId",
		"sendOOBServiceError": "sendOOBServiceError",
	};

	Object.freeze(mappings);

	var typings = {
		"username": "string",
		"AuthenticationType": "string",
		"OTP_SENT": "boolean",
		"password": "string",
		"isPasswordRequired": "boolean",
		"msgId": "string",
		"sendOOBServiceError": "string",
	}

	Object.freeze(typings);

	var primaryKeys = [
					"username",
	];

	Object.freeze(primaryKeys);

	var config = {
		mappings: mappings,
		typings: typings,
		primaryKeys: primaryKeys,
		serviceName: "HIDAuthService",
		tableName: "OTPRequest"
	};

	Object.freeze(config);

	return config;
})