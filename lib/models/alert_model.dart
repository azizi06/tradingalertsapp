class AlertType {
  static const String priceOver = "Price is over";
  static const String priceBelow= "Price is below";
  static const String change24HOver = "24H change is over";
  static const String change24HBelow = "24H change is below";
}

class AlertModel {
  final String coinID;

  final String type;
  final double coinPrice;
  final double value;
  final bool isNotified;
  final String fcmToken;
  final String uid;
  final DateTime createdAt;

  String? documentId;
  AlertModel({
    required this.uid,
    required this.coinID,
    required this.type,
    required this.coinPrice,
    required this.value,
    required this.createdAt,
    required this.fcmToken,
    required this.isNotified,
    this.documentId
  });

  /// Converts the model to a JSON format for storage or networking.
  Map<String, dynamic> toJson() => {
        'uid' : uid,
        'coinID': coinID,
        'type': type,
        'coinPrice': coinPrice,
        'value': value,
        'isNotified': isNotified,
        'fcmToken': fcmToken,
        'createdAt': createdAt.toIso8601String(),
        if (documentId != null) 'documentId': documentId,
      };

  /// Creates an instance of AlertModel from a JSON object.
  factory AlertModel.fromJson(Map<String, dynamic> json) {
    return AlertModel(
      coinID: json['coinID'],
      type: json['type'],
      coinPrice: json['coinPrice'],
      value: json['value'],
      fcmToken: json['fcmToken'],
      isNotified: json['isNotified'],
      createdAt: DateTime.parse(json['createdAt']),
      uid: json['uid'],
       //documentId: json['documentId'],
    );
  }
}
