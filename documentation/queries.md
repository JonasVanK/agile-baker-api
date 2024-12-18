# Queries
## Body Content for `getPeople` Request

`getPeople` is the "endpoint" for getting data from al the users


### Possible fields
- id
- first_name
- last_name

### Example Body

```json
{
  "query": "query { getPeople { id first_name last_name } }"
}
```
## Body Content for `getProducts` Request

`getProducts` is the "endpoint" for getting data from al the Products


### Possible fields
- id
- product_name
- price
- image
- day_of_week

### Example Body

```json
{
  "query": "{ getProducts { id product_name price image day_of_week } }"
}
```
## Body Content for `getProductsByDayOfWeek` Request

`getProductsByDayOfWeek` is the "endpoint" for getting data from al the Products of the given day of week


### Possible fields
- id
- product_name
- price
- image
- day_of_week

### Example Body

```json
{
  "query": "{ getProductsByDayOfWeek(day_of_week: \"monday\") { id product_name price image day_of_week } }"
}
```
## Body Content for `getProduct` Request

`getProduct` is the "endpoint" for getting data from the Product of the given id


### Possible fields
- id
- product_name
- price
- image
- day_of_week

### Example Body

```json
{
  "query": "{ getProduct(id: 1) { id product_name price image day_of_week } }"
}
```
## Body Content for `getEmployees` Request

`getEmployees` is the "endpoint" for getting data from al the Employees


### Possible fields
- id
- first_name
- last_name
- difficulty
- active
- image

### Example Body

```json
{
    "query": "{ getEmployees { id, first_name, last_name, difficulty, active, image } }"
}
```
## Body Content for `getActiveEmployees` Request

`getActiveEmployees` is the "endpoint" for getting data from al active Employees


### Possible fields
- id
- first_name
- last_name
- difficulty
- active
- image

### Example Body

```json
{
    "query": "{ getActiveEmployees { id, first_name, last_name, difficulty, active, image } }"
}
```
## Body Content for `getEmployee` Request

`getEmployee` is the "endpoint" for getting data from an Employee


### Possible fields
- id
- first_name
- last_name
- difficulty
- active
- image

### Example Body

```json
{
    "query": "{ getEmployee(id: 1) { id, first_name, last_name, difficulty, active, image } }"
}
```
## Body Content for `getSites` Request

`getSites` is the "endpoint" for getting data from al the Sites


### Possible fields
- id
- name

### Example Body

```json
{
  "query": "{ getSites { id name } }"
}
```
## Body Content for `getSite` Request

`getSite` is the "endpoint" for getting data from the Site of the given id


### Possible fields
- id
- name

### Example Body

```json
{
    "query": "{ getSite(id: 1) { id, name } }"
}
```
## Body Content for `getDefaultOrdersBySite` Request

`getDefaultOrdersBySite` is the "endpoint" for getting the default orders of a site


### Possible fields
- id
- site_id
- day_of_week
- products
  - id
  - product_name
  - price
  - image
  - day_of_week
  - amount

### Example Body

```json
{
    "query": "{ getDefaultOrdersBySite(id: 1) { id, products { id, product_name } } }"
}
```
## Body Content for `getDefaultOrdersByDayOfWeek` Request

`getDefaultOrdersByDayOfWeek` is the "endpoint" for getting the default orders of a day of the week


### Possible fields
- id
- site_id
- day_of_week
- products
  - id
  - product_name
  - price
  - image
  - day_of_week
  - amount

### Example Body

```json
{
    "query": "{ getDefaultOrdersByDayOfWeek(day_of_week: 'monday') { id, products { id, product_name } } }"
}
```
## Body Content for `getDefaultOrder` Request

`getDefaultOrder` is the "endpoint" for getting the default order with a certain id


### Possible fields
- id
- site_id
- day_of_week
- products
  - id
  - product_name
  - price
  - image
  - day_of_week
  - amount

### Example Body

```json
{
    "query": "{ getDefaultOrder(id: 1) { id, products { id, product_name } } }"
}
```
## Body Content for `getOrders` Request

`getOrders` is the "endpoint" for getting al the data from al the orders


### Possible fields
- id 
- price 
- paid 
- completed 
- order_placed_date 
- order_date
- order_handled_date 
- payment_type 
- people  
  - id 
  - first_name 
  - last_name 
- employees_created_order 
  - people_id 
  - is_admin image 
  - active difficulty 
- employees_handled_order 
  - people_id 
  - is_admin 
  - image 
  - active 
  - difficulty  
- site 
  - id 
  - name  
 products 
  - id 
  - product_name 
  - price 
  - image 
  - day_of_week 
  - amount

### Example Body

```json
{
  "query": "{ getOrders { id price paid completed order_placed_date order_date order_handled_date payment_type people { id first_name last_name } employees_created_order { people_id is_admin image active difficulty } employees_handled_order { people_id is_admin image active difficulty } site { id name } products { id product_name price image day_of_week amount} } }"
}
```
## Body Content for `getOrderByDate` Request

`getOrderByDate` is the "endpoint" for getting al the data from al the orders with given date


### Possible fields
- id 
- price 
- paid 
- completed 
- order_placed_date 
- order_date
- order_handled_date 
- payment_type 
- people  
  - id 
  - first_name 
  - last_name 
- employees_created_order 
  - people_id 
  - is_admin image 
  - active difficulty 
- employees_handled_order 
  - people_id 
  - is_admin 
  - image 
  - active 
  - difficulty  
- site 
  - id 
  - name  
 products 
  - id 
  - product_name 
  - price 
  - image 
  - day_of_week 
  - amount

### Example Body

```json
{
  "query": "{ getOrdersByDate (date: \"2024-11-02\"){ id price paid completed order_placed_date order_date order_handled_date payment_type people { id first_name last_name } employees_created_order { people_id is_admin image active difficulty } employees_handled_order { people_id is_admin image active difficulty } site { id name } products { id product_name price image day_of_week amount} } }"
}
```
## Body Content for `getOrder` Request

`getOrder` is the "endpoint" for getting al the data from the order with given id


### Possible fields
- id 
- price 
- paid 
- completed 
- order_placed_date 
- order_date
- order_handled_date 
- payment_type 
- people  
  - id 
  - first_name 
  - last_name 
- employees_created_order 
  - people_id 
  - is_admin image 
  - active difficulty 
- employees_handled_order 
  - people_id 
  - is_admin 
  - image 
  - active 
  - difficulty  
- site 
  - id 
  - name  
 products 
  - id 
  - product_name 
  - price 
  - image 
  - day_of_week 
  - amount

### Example Body

```json
{
  "query": "{ getOrder (id: 1) { id price paid completed order_placed_date order_date order_handled_date payment_type people { id first_name last_name } employees_created_order { people_id is_admin image active difficulty } employees_handled_order { people_id is_admin image active difficulty } site { id name } products { id product_name price image day_of_week amount} } }"
}
```

## Body Content for `orderBySite` Request
`orderBySite` is the "endpoint" for fetching orders associated with a specific site.


### Possible Fields 
- `id`
- `price`
- `paid`
- `completed`
- `person`
  - `id`
  - `first_name`
  - `last_name`
- `created_by_employee`
  - `people_id`
  - `is_admin`
  - `image`
  - `active`
  - `difficulty`
- `handled_by_employee`
  - `people_id`
  - `is_admin`
  - `image`
  - `active`
  - `difficulty`
- `site`
  - `id`
  - `name`
- `orderHasProducts`
  - `id`
  - `product_name`
  - `price`
  - `image`
  - `day_of_week`
  - `amount`

### Example Body
```json
{
  "query": "{getOrdersBySite(id: 1) { id price paid completed order_placed_date order_date order_handled_date payment_type people { id first_name last_name } employees_created_order { people_id is_admin image active difficulty } employees_handled_order { people_id is_admin image active difficulty } site { id name } products { id product_name price image day_of_week amount} } }"
}
```
