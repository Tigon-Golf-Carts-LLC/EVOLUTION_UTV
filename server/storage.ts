import { type Vehicle, type InsertVehicle, type Dealership, type InsertDealership, type State, type InsertState } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Vehicles
  getVehicles(): Promise<Vehicle[]>;
  getVehicle(id: string): Promise<Vehicle | undefined>;
  getVehicleBySlug(slug: string): Promise<Vehicle | undefined>;
  getFeaturedVehicles(): Promise<Vehicle[]>;
  createVehicle(vehicle: InsertVehicle): Promise<Vehicle>;
  
  // Dealerships
  getDealerships(): Promise<Dealership[]>;
  getDealership(id: string): Promise<Dealership | undefined>;
  getDealershipsByState(state: string): Promise<Dealership[]>;
  createDealership(dealership: InsertDealership): Promise<Dealership>;
  
  // States
  getStates(): Promise<State[]>;
  getState(id: string): Promise<State | undefined>;
  getStateBySlug(slug: string): Promise<State | undefined>;
  createState(state: InsertState): Promise<State>;
}

export class MemStorage implements IStorage {
  private vehicles: Map<string, Vehicle>;
  private dealerships: Map<string, Dealership>;
  private states: Map<string, State>;

  constructor() {
    this.vehicles = new Map();
    this.dealerships = new Map();
    this.states = new Map();
    this.initializeData();
  }

  private initializeData() {
    // Initialize vehicles with real EVolution data
    const vehicleData: Vehicle[] = [
      // TURFMAN Series - Only 3 Models
      {
        id: "1",
        name: "EVOLUTION® TURFMAN 200",
        model: "TURFMAN 200",
        slug: "evolution-turfman-200",
        description: "Discover the EVOLUTION® TURFMAN 200 lineup and its unique features. Compact turf maintenance vehicle.",
        price: 6795,
        range: "30-40 miles",
        features: ["Compact Design", "Turf Friendly", "Maintenance Ready", "Utility Focus"],
        imageUrl: "/images/vehicles/EVOLUTION TURFMAN 200.jpg",
        category: "utility",
        series: "TURFMAN",
        externalUrl: "https://tigongolfcarts.com/evolution/turfman/200/",
        isAvailable: true,
        isFeatured: true,
        specifications: {
          power: {
            battery: "48V Lithium",
            motor: "5kW AC Motor",
            controller: "350A Evolution AC Controller",
            topSpeed: "25 mph"
          },
          dimensions: {
            length: "95 inches",
            width: "50 inches",
            height: "75 inches"
          },
          features: {
            brakes: "Hydraulic disc brakes",
            seating: "2-passenger bench seat",
            lights: "LED work lighting",
            warranty: "8-year limited warranty",
            seatbelts: "✓ Yes"
          },
          capacity: {
            passengers: "2",
            payload: "800 lbs"
          }
        }
      },
      {
        id: "2",
        name: "EVOLUTION® TURFMAN 800",
        model: "TURFMAN 800",
        slug: "evolution-turfman-800",
        description: "Discover the EVOLUTION® TURFMAN 800 lineup and its unique features. Heavy-duty turf maintenance vehicle.",
        price: 9995,
        range: "30-40 miles",
        features: ["Heavy-Duty", "Extended Range", "Professional Grade", "Turf Care"],
        imageUrl: "/images/vehicles/EVOLUTION TURFMAN 800.jpg",
        category: "utility",
        series: "TURFMAN",
        externalUrl: "https://tigongolfcarts.com/evolution/turfman/800/",
        isAvailable: true,
        isFeatured: true,
        specifications: {
          power: {
            battery: "48V Lithium",
            motor: "7.5kW AC Motor",
            controller: "500A Evolution AC Controller",
            topSpeed: "25 mph"
          },
          dimensions: {
            length: "110 inches",
            width: "55 inches",
            height: "78 inches"
          },
          features: {
            brakes: "Heavy-duty hydraulic disc brakes",
            seating: "2-passenger professional seating",
            lights: "LED work lighting package",
            warranty: "8-year limited warranty",
            seatbelts: "✓ Yes"
          },
          capacity: {
            passengers: "2",
            payload: "1,200 lbs"
          }
        }
      },
      {
        id: "3",
        name: "EVOLUTION® TURFMAN 1000",
        model: "TURFMAN 1000",
        slug: "evolution-turfman-1000",
        description: "Discover the EVOLUTION® TURFMAN 1000 lineup and its unique features. Maximum capacity turf maintenance vehicle.",
        price: 9995,
        range: "30-40 miles",
        features: ["Maximum Capacity", "Professional Grade", "Heavy-Duty Design", "Commercial Ready"],
        imageUrl: "/images/vehicles/EVOLUTION TURFMAN 1000.jpg",
        category: "utility",
        series: "TURFMAN",
        externalUrl: "https://tigongolfcarts.com/evolution/turfman/1000/",
        isAvailable: true,
        isFeatured: true,
        specifications: {
          power: {
            battery: "48V Lithium",
            motor: "7.5kW AC Motor",
            controller: "500A Evolution AC Controller",
            topSpeed: "25 mph"
          },
          dimensions: {
            length: "115 inches",
            width: "58 inches",
            height: "78 inches"
          },
          features: {
            brakes: "Heavy-duty hydraulic disc brakes",
            seating: "2-passenger commercial seating",
            lights: "LED commercial lighting",
            warranty: "8-year limited warranty",
            seatbelts: "✓ Yes"
          },
          capacity: {
            passengers: "2",
            payload: "1,500 lbs"
          }
        }
      }
    ];

    vehicleData.forEach(vehicle => this.vehicles.set(vehicle.id, vehicle));

    // Initialize US states
    const stateData: State[] = [
      { id: "1", name: "Alabama", abbreviation: "AL", slug: "alabama", description: "Electric vehicles available throughout Alabama with authorized dealers in major cities.", dealerCount: 5, emoji: "🏛️" },
      { id: "2", name: "Alaska", abbreviation: "AK", slug: "alaska", description: "EVolution electric vehicles serving Alaska's unique transportation needs.", dealerCount: 2, emoji: "🏔️" },
      { id: "3", name: "Arizona", abbreviation: "AZ", slug: "arizona", description: "Arizona's leading electric vehicle dealer network with comprehensive service.", dealerCount: 8, emoji: "🌵" },
      { id: "4", name: "Arkansas", abbreviation: "AR", slug: "arkansas", description: "Sustainable transportation solutions for Arkansas communities.", dealerCount: 4, emoji: "💎" },
      { id: "5", name: "California", abbreviation: "CA", slug: "california", description: "California's premier electric vehicle destination with extensive dealer network.", dealerCount: 24, emoji: "🌟" },
      { id: "6", name: "Colorado", abbreviation: "CO", slug: "colorado", description: "High-altitude electric vehicle solutions for Colorado's diverse terrain.", dealerCount: 7, emoji: "🏔️" },
      { id: "7", name: "Connecticut", abbreviation: "CT", slug: "connecticut", description: "New England's electric vehicle headquarters serving Connecticut residents.", dealerCount: 6, emoji: "🍂" },
      { id: "8", name: "Delaware", abbreviation: "DE", slug: "delaware", description: "Compact state, comprehensive electric vehicle coverage in Delaware.", dealerCount: 2, emoji: "💙" },
      { id: "9", name: "Florida", abbreviation: "FL", slug: "florida", description: "Florida's extensive electric vehicle network from Miami to Jacksonville.", dealerCount: 15, emoji: "🌴" },
      { id: "10", name: "Georgia", abbreviation: "GA", slug: "georgia", description: "Peach State electric vehicle solutions with statewide dealer support.", dealerCount: 9, emoji: "🍑" },
      { id: "11", name: "Hawaii", abbreviation: "HI", slug: "hawaii", description: "Island paradise electric vehicle solutions for sustainable transportation.", dealerCount: 3, emoji: "🌺" },
      { id: "12", name: "Idaho", abbreviation: "ID", slug: "idaho", description: "Electric vehicles for Idaho's rural and urban communities.", dealerCount: 3, emoji: "🥔" },
      { id: "13", name: "Illinois", abbreviation: "IL", slug: "illinois", description: "Midwest electric vehicle leadership serving Illinois from Chicago to Springfield.", dealerCount: 9, emoji: "🌾" },
      { id: "14", name: "Indiana", abbreviation: "IN", slug: "indiana", description: "Hoosier State electric vehicle solutions with comprehensive dealer network.", dealerCount: 6, emoji: "🏎️" },
      { id: "15", name: "Iowa", abbreviation: "IA", slug: "iowa", description: "Iowa's electric vehicle revolution with sustainable transportation options.", dealerCount: 4, emoji: "🌽" },
      { id: "16", name: "Kansas", abbreviation: "KS", slug: "kansas", description: "Sunflower State electric vehicle dealers serving Kansas communities.", dealerCount: 4, emoji: "🌻" },
      { id: "17", name: "Kentucky", abbreviation: "KY", slug: "kentucky", description: "Bluegrass State electric vehicle solutions with statewide coverage.", dealerCount: 5, emoji: "🐴" },
      { id: "18", name: "Louisiana", abbreviation: "LA", slug: "louisiana", description: "Louisiana's electric vehicle network from New Orleans to Shreveport.", dealerCount: 6, emoji: "🎷" },
      { id: "19", name: "Maine", abbreviation: "ME", slug: "maine", description: "Pine Tree State electric vehicle solutions for Maine's communities.", dealerCount: 3, emoji: "🦞" },
      { id: "20", name: "Maryland", abbreviation: "MD", slug: "maryland", description: "Old Line State electric vehicle dealers serving Maryland residents.", dealerCount: 7, emoji: "🦀" },
      { id: "21", name: "Massachusetts", abbreviation: "MA", slug: "massachusetts", description: "Bay State electric vehicle leadership with comprehensive dealer network.", dealerCount: 8, emoji: "🎓" },
      { id: "22", name: "Michigan", abbreviation: "MI", slug: "michigan", description: "Great Lakes State electric vehicle innovation with statewide dealers.", dealerCount: 10, emoji: "🚗" },
      { id: "23", name: "Minnesota", abbreviation: "MN", slug: "minnesota", description: "Land of 10,000 Lakes electric vehicle solutions for Minnesota.", dealerCount: 7, emoji: "❄️" },
      { id: "24", name: "Mississippi", abbreviation: "MS", slug: "mississippi", description: "Magnolia State electric vehicle dealers serving Mississippi communities.", dealerCount: 4, emoji: "🌸" },
      { id: "25", name: "Missouri", abbreviation: "MO", slug: "missouri", description: "Show-Me State electric vehicle solutions with comprehensive coverage.", dealerCount: 6, emoji: "🎯" },
      { id: "26", name: "Montana", abbreviation: "MT", slug: "montana", description: "Big Sky Country electric vehicle solutions for Montana's vast landscapes.", dealerCount: 3, emoji: "🦬" },
      { id: "27", name: "Nebraska", abbreviation: "NE", slug: "nebraska", description: "Cornhusker State electric vehicle dealers serving Nebraska communities.", dealerCount: 3, emoji: "🌽" },
      { id: "28", name: "Nevada", abbreviation: "NV", slug: "nevada", description: "Silver State electric vehicle solutions from Las Vegas to Reno.", dealerCount: 5, emoji: "🎰" },
      { id: "29", name: "New Hampshire", abbreviation: "NH", slug: "new-hampshire", description: "Live Free or Die state electric vehicle solutions for New Hampshire.", dealerCount: 3, emoji: "🏔️" },
      { id: "30", name: "New Jersey", abbreviation: "NJ", slug: "new-jersey", description: "Garden State electric vehicle network serving New Jersey residents.", dealerCount: 9, emoji: "🏖️" },
      { id: "31", name: "New Mexico", abbreviation: "NM", slug: "new-mexico", description: "Land of Enchantment electric vehicle solutions for New Mexico.", dealerCount: 4, emoji: "🌶️" },
      { id: "32", name: "New York", abbreviation: "NY", slug: "new-york", description: "Empire State electric vehicle leadership from NYC to Buffalo.", dealerCount: 12, emoji: "🏙️" },
      { id: "33", name: "North Carolina", abbreviation: "NC", slug: "north-carolina", description: "Tar Heel State electric vehicle solutions with statewide dealer network.", dealerCount: 8, emoji: "🌙" },
      { id: "34", name: "North Dakota", abbreviation: "ND", slug: "north-dakota", description: "Peace Garden State electric vehicle dealers serving North Dakota.", dealerCount: 2, emoji: "🌻" },
      { id: "35", name: "Ohio", abbreviation: "OH", slug: "ohio", description: "Buckeye State electric vehicle solutions serving Ohio's diverse communities.", dealerCount: 10, emoji: "🌰" },
      { id: "36", name: "Oklahoma", abbreviation: "OK", slug: "oklahoma", description: "Sooner State electric vehicle dealers with comprehensive Oklahoma coverage.", dealerCount: 5, emoji: "🛢️" },
      { id: "37", name: "Oregon", abbreviation: "OR", slug: "oregon", description: "Pacific Northwest electric vehicle solutions for Oregon's communities.", dealerCount: 6, emoji: "🌲" },
      { id: "38", name: "Pennsylvania", abbreviation: "PA", slug: "pennsylvania", description: "Keystone State electric vehicle network from Philadelphia to Pittsburgh.", dealerCount: 11, emoji: "🔔" },
      { id: "39", name: "Rhode Island", abbreviation: "RI", slug: "rhode-island", description: "Ocean State electric vehicle solutions for Rhode Island residents.", dealerCount: 2, emoji: "⚓" },
      { id: "40", name: "South Carolina", abbreviation: "SC", slug: "south-carolina", description: "Palmetto State electric vehicle dealers serving South Carolina.", dealerCount: 6, emoji: "🌴" },
      { id: "41", name: "South Dakota", abbreviation: "SD", slug: "south-dakota", description: "Mount Rushmore State electric vehicle solutions for South Dakota.", dealerCount: 2, emoji: "🗻" },
      { id: "42", name: "Tennessee", abbreviation: "TN", slug: "tennessee", description: "Volunteer State electric vehicle dealers from Memphis to Nashville.", dealerCount: 7, emoji: "🎵" },
      { id: "43", name: "Texas", abbreviation: "TX", slug: "texas", description: "Lone Star State electric vehicle leadership with extensive dealer network.", dealerCount: 18, emoji: "⭐" },
      { id: "44", name: "Utah", abbreviation: "UT", slug: "utah", description: "Beehive State electric vehicle solutions for Utah's unique terrain.", dealerCount: 5, emoji: "🏔️" },
      { id: "45", name: "Vermont", abbreviation: "VT", slug: "vermont", description: "Green Mountain State electric vehicle dealers serving Vermont communities.", dealerCount: 2, emoji: "🍁" },
      { id: "46", name: "Virginia", abbreviation: "VA", slug: "virginia", description: "Old Dominion electric vehicle solutions with comprehensive Virginia coverage.", dealerCount: 0, emoji: "🏛️" },
      { id: "47", name: "Washington", abbreviation: "WA", slug: "washington", description: "Evergreen State electric vehicle leadership from Seattle to Spokane.", dealerCount: 9, emoji: "🌲" },
      { id: "48", name: "West Virginia", abbreviation: "WV", slug: "west-virginia", description: "Mountain State electric vehicle dealers serving West Virginia.", dealerCount: 3, emoji: "⛰️" },
      { id: "49", name: "Wisconsin", abbreviation: "WI", slug: "wisconsin", description: "Badger State electric vehicle solutions for Wisconsin communities.", dealerCount: 6, emoji: "🧀" },
      { id: "50", name: "Wyoming", abbreviation: "WY", slug: "wyoming", description: "Equality State electric vehicle dealers serving Wyoming's communities.", dealerCount: 2, emoji: "🦬" },
    ];

    stateData.forEach(state => this.states.set(state.id, state));

    // Initialize dealerships with real data from TIGON Evolution network
    const dealershipData: Dealership[] = [
      {
        id: "1",
        name: "TIGON National",
        address: "National Headquarters",
        city: "National",
        state: "National",
        zipCode: null,
        phone: "1-844-844-6638",
        email: "sales@evolutionutv.com",
        membershipId: null,
        latitude: null,
        longitude: null,
      },
      {
        id: "2",
        name: "TIGON Dover",
        address: "5158 N Dupont Hwy",
        city: "Dover",
        state: "Delaware",
        zipCode: "19901",
        phone: "302-546-0010",
        email: "dover@evolutionutv.com",
        membershipId: null,
        latitude: "39.22044318468275",
        longitude: "-75.57452048907642",
      },
      {
        id: "3",
        name: "TIGON Pocono",
        address: "1712 Pennsylvania 940",
        city: "Pocono Pines",
        state: "Pennsylvania",
        zipCode: "18350",
        phone: "570-643-0152",
        email: "pocono@evolutionutv.com",
        membershipId: null,
        latitude: "41.10286354605563",
        longitude: "-75.48758590250345",
      },
      {
        id: "4",
        name: "TIGON Ocean View",
        address: "101 NJ-50",
        city: "Ocean View",
        state: "New Jersey",
        zipCode: "08230",
        phone: "609-840-0404",
        email: "oceanview@evolutionutv.com",
        membershipId: null,
        latitude: "39.22254797811702",
        longitude: "-74.70417212536503",
      },
      {
        id: "5",
        name: "TIGON Hatfield",
        address: "2333 Bethlehem Pike",
        city: "Hatfield",
        state: "Pennsylvania",
        zipCode: "19440",
        phone: "215-595-8736",
        email: "hatfield@evolutionutv.com",
        membershipId: null,
        latitude: "40.29839945958623",
        longitude: "-75.28308913039525",
      },
      {
        id: "6",
        name: "TIGON Scranton-Wilkes-Barre",
        address: "1225 N Keyser Ave #2",
        city: "Scranton",
        state: "Pennsylvania",
        zipCode: "18504",
        phone: "570-344-4443",
        email: "scranton@evolutionutv.com",
        membershipId: null,
        latitude: "41.4374075",
        longitude: "-75.6835104",
      },
      {
        id: "7",
        name: "TIGON Raleigh",
        address: "2700 S Wilmington St",
        city: "Raleigh",
        state: "North Carolina",
        zipCode: "27603",
        phone: "984-489-0296",
        email: "raleigh@evolutionutv.com",
        membershipId: null,
        latitude: "35.7471032",
        longitude: "-78.6452007",
      },
      {
        id: "8",
        name: "TIGON South Bend",
        address: "52129 State Road 933",
        city: "South Bend",
        state: "Indiana",
        zipCode: "46637",
        phone: "574-703-0456",
        email: "southbend@evolutionutv.com",
        membershipId: null,
        latitude: "41.7360283",
        longitude: "-86.2511865",
      },
      {
        id: "9",
        name: "TIGON Gloucester Point",
        address: "2810 George Washington Memorial Hwy",
        city: "Gloucester Point",
        state: "Virginia",
        zipCode: "23072",
        phone: "804-792-0234",
        email: "gloucesterpoint@evolutionutv.com",
        membershipId: null,
        latitude: "37.2850625",
        longitude: "-76.5074161",
      },
      {
        id: "10",
        name: "TIGON Bayville",
        address: "155 Atlantic City Blvd",
        city: "Bayville",
        state: "New Jersey",
        zipCode: "08721",
        phone: "732-908-7166",
        email: "bayville@evolutionutv.com",
        membershipId: null,
        latitude: "39.9277698",
        longitude: "-74.1748497",
      },
      {
        id: "11",
        name: "TIGON Waretown",
        address: "526 US-9",
        city: "Waretown",
        state: "New Jersey",
        zipCode: "08758",
        phone: "732-998-8146",
        email: "waretown@evolutionutv.com",
        membershipId: null,
        latitude: null,
        longitude: null,
      },
      {
        id: "12",
        name: "TIGON Orangeburg",
        address: "4166 North Rd",
        city: "Orangeburg",
        state: "South Carolina",
        zipCode: "29118",
        phone: "803-596-0246",
        email: "orangeburg@evolutionutv.com",
        membershipId: null,
        latitude: "33.547201",
        longitude: "-80.9162039",
      },
      {
        id: "13",
        name: "TIGON Swanton",
        address: "10420 Airport Hwy",
        city: "Swanton",
        state: "Ohio",
        zipCode: "43558",
        phone: "419-402-8400",
        email: "swanton@evolutionutv.com",
        membershipId: null,
        latitude: "41.6013184",
        longitude: "-83.7926472",
      },
      {
        id: "14",
        name: "TIGON Lecanto",
        address: "299 E. Gulf to Lake Hwy",
        city: "Lecanto",
        state: "Florida",
        zipCode: "34461",
        phone: "352-453-0345",
        email: "lecanto@evolutionutv.com",
        membershipId: null,
        latitude: "28.858622",
        longitude: "-82.4295381",
      },
      {
        id: "15",
        name: "TIGON Long Pond",
        address: "4738 PA-115",
        city: "Long Pond",
        state: "Pennsylvania",
        zipCode: "18334",
        phone: "570-580-0567",
        email: "longpond@evolutionutv.com",
        membershipId: null,
        latitude: "41.053988",
        longitude: "-75.534146",
      },
      {
        id: "16",
        name: "TIGON Pleasantville",
        address: "7000 Black Horse Pike",
        city: "Pleasantville",
        state: "New Jersey",
        zipCode: "08232",
        phone: "640-444-3094",
        email: "pleasantville@evolutionutv.com",
        membershipId: null,
        latitude: "39.38812835576412",
        longitude: "-74.5186949022294",
      },
      {
        id: "17",
        name: "TIGON Portsmouth",
        address: "2008 Portsmouth Blvd",
        city: "Portsmouth",
        state: "Virginia",
        zipCode: "23704",
        phone: "757-977-0146",
        email: "portsmouth@evolutionutv.com",
        membershipId: null,
        latitude: "36.817786",
        longitude: "-76.3235434",
      },
      {
        id: "18",
        name: "TIGON Virginia Beach",
        address: "1101 Virginia Beach Blvd",
        city: "Virginia Beach",
        state: "Virginia",
        zipCode: "23451",
        phone: "1-844-844-6638",
        email: "virginiabeach@evolutionutv.com",
        membershipId: null,
        latitude: "36.8414381",
        longitude: "-75.9965854",
      },
      {
        id: "19",
        name: "TriState Golf Cars",
        address: "Regional Dealer",
        city: "Tri-State Area",
        state: "Pennsylvania",
        zipCode: null,
        phone: "1-844-844-6638",
        email: "tristate@evolutionutv.com",
        membershipId: null,
        latitude: null,
        longitude: null,
      }
    ];

    dealershipData.forEach(dealership => this.dealerships.set(dealership.id, dealership));
  }

  // Vehicle methods
  async getVehicles(): Promise<Vehicle[]> {
    return Array.from(this.vehicles.values());
  }

  async getVehicle(id: string): Promise<Vehicle | undefined> {
    return this.vehicles.get(id);
  }

  async getVehicleBySlug(slug: string): Promise<Vehicle | undefined> {
    return Array.from(this.vehicles.values()).find(vehicle => vehicle.slug === slug);
  }

  async getFeaturedVehicles(): Promise<Vehicle[]> {
    return Array.from(this.vehicles.values()).filter(vehicle => vehicle.isFeatured);
  }

  async createVehicle(insertVehicle: InsertVehicle): Promise<Vehicle> {
    const id = randomUUID();
    const defaultSpecs = {
      power: { battery: "", motor: "", controller: "", topSpeed: "" },
      dimensions: { length: "", width: "", height: "" },
      features: { brakes: "", seating: "", lights: "", warranty: "" },
      capacity: { passengers: "" }
    };
    const vehicle: Vehicle = { 
      ...insertVehicle, 
      id,
      externalUrl: insertVehicle.externalUrl ?? null,
      features: insertVehicle.features ?? null,
      specifications: insertVehicle.specifications ?? null,
      isAvailable: insertVehicle.isAvailable ?? null,
      isFeatured: insertVehicle.isFeatured ?? null
    };
    this.vehicles.set(id, vehicle);
    return vehicle;
  }

  // Dealership methods
  async getDealerships(): Promise<Dealership[]> {
    return Array.from(this.dealerships.values());
  }

  async getDealership(id: string): Promise<Dealership | undefined> {
    return this.dealerships.get(id);
  }

  async getDealershipsByState(state: string): Promise<Dealership[]> {
    return Array.from(this.dealerships.values()).filter(dealership => 
      dealership.state.toLowerCase() === state.toLowerCase()
    );
  }

  async createDealership(insertDealership: InsertDealership): Promise<Dealership> {
    const id = randomUUID();
    const dealership: Dealership = { 
      ...insertDealership, 
      id,
      membershipId: insertDealership.membershipId ?? null,
      zipCode: null,
      latitude: null,
      longitude: null
    };
    this.dealerships.set(id, dealership);
    return dealership;
  }

  // State methods
  async getStates(): Promise<State[]> {
    return Array.from(this.states.values());
  }

  async getState(id: string): Promise<State | undefined> {
    return this.states.get(id);
  }

  async getStateBySlug(slug: string): Promise<State | undefined> {
    return Array.from(this.states.values()).find(state => state.slug === slug);
  }

  async createState(insertState: InsertState): Promise<State> {
    const id = randomUUID();
    const state: State = { 
      ...insertState, 
      id,
      dealerCount: insertState.dealerCount || 0
    };
    this.states.set(id, state);
    return state;
  }
}

export const storage = new MemStorage();
