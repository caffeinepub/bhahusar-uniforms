import Map "mo:core/Map";
import Array "mo:core/Array";
import Time "mo:core/Time";
import Order "mo:core/Order";
import Int "mo:core/Int";

actor {
  type Inquiry = {
    name : Text;
    phone : Text;
    uniformType : Text;
    quantity : Text;
    message : Text;
    timestamp : Time.Time;
  };

  module Inquiry {
    public func compareByTimestamp(inquiry1 : Inquiry, inquiry2 : Inquiry) : Order.Order {
      Int.compare(inquiry1.timestamp, inquiry2.timestamp);
    };
  };

  let inquiries = Map.empty<Nat, Inquiry>();
  var nextId = 0;

  public shared ({ caller }) func submitInquiry(name : Text, phone : Text, uniformType : Text, quantity : Text, message : Text) : async () {
    let inquiry : Inquiry = {
      name;
      phone;
      uniformType;
      quantity;
      message;
      timestamp = Time.now();
    };
    inquiries.add(nextId, inquiry);
    nextId += 1;
  };

  public query ({ caller }) func getAllInquiries() : async [Inquiry] {
    inquiries.values().toArray().sort(Inquiry.compareByTimestamp);
  };
};
