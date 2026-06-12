# Database Schema (MongoDB / Mongoose)

All collections include `createdAt` / `updatedAt` (timestamps).

## users
| Field | Type | Notes |
|---|---|---|
| name | String | required |
| email | String | required, unique, indexed, lowercase |
| phone | String | |
| password | String | hashed (bcrypt, cost 12), `select:false` |
| avatar | String | Cloudinary URL |
| provider | Enum | `local` \| `google` \| `linkedin` |
| role | Enum | `user` \| `consultant` \| `manager` \| `admin` |
| isVerified | Boolean | set true after OTP / OAuth |
| otp | { code, expiresAt } | `select:false`, 10-min TTL |
| resetToken | { token, expiresAt } | `select:false`, 30-min TTL |
| lastLoginAt | Date | |

## leads  *(quote requests)*
| Field | Type | Notes |
|---|---|---|
| name, email | String | required |
| company, companySize, service, budget, details | String | |
| source | String | e.g. `quote-form` |
| status | Enum | `new` \| `qualified` \| `proposal` \| `won` \| `lost` (indexed) |
| owner | ObjectId → User | assigned consultant |

## consultations
| Field | Type | Notes |
|---|---|---|
| user | ObjectId → User | optional |
| name, email | String | required |
| service | String | |
| preferredDate | Date | |
| message | String | |
| status | Enum | `requested` \| `confirmed` \| `completed` \| `cancelled` |
| consultant | ObjectId → User | |

## services
| Field | Type | Notes |
|---|---|---|
| slug | String | unique |
| title, tagline, icon, overview | String | |
| benefits | [String] | |
| process | [{ step, detail }] | |
| faqs | [{ q, a }] | |
| published | Boolean | |

## posts  *(blog)*
| Field | Type | Notes |
|---|---|---|
| slug | String | unique, indexed |
| title, excerpt, body, category, coverImage | String | |
| tags | [String] | |
| author | ObjectId → User | |
| featured, published | Boolean | |
| views | Number | incremented on read |

## testimonials
| Field | Type | Notes |
|---|---|---|
| quote, name | String | required |
| title, company, avatar, videoUrl | String | |
| rating | Number | 1–5 |
| approved | Boolean | moderation gate |

## subscribers
| Field | Type | Notes |
|---|---|---|
| email | String | unique, lowercase |
| confirmed | Boolean | double opt-in |

## Indexes
- `users.email`, `posts.slug`, `leads.status` for query performance.
- Add compound `{ status:1, createdAt:-1 }` on `leads` for CRM listing at scale.
