import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Array "mo:core/Array";
import Map "mo:core/Map";

actor {
  type ContactInquiry = {
    name : Text;
    email : Text;
    phone : Text;
    company : Text;
    message : Text;
    date : Text;
  };

  module ContactInquiry {
    public func compare(c1 : ContactInquiry, c2 : ContactInquiry) : Order.Order {
      Text.compare(c1.email, c2.email);
    };
  };

  let contactInquiries = Map.empty<Text, ContactInquiry>();

  public shared ({ caller }) func submitInquiry(
    id : Text,
    name : Text,
    email : Text,
    phone : Text,
    company : Text,
    message : Text,
    date : Text,
  ) : async () {
    let inquiry : ContactInquiry = {
      name;
      email;
      phone;
      company;
      message;
      date;
    };
    contactInquiries.add(id, inquiry);
  };

  public query ({ caller }) func getAllInquiries() : async [ContactInquiry] {
    contactInquiries.values().toArray().sort();
  };
};
