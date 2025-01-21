# Mutation 
## Body Content for `createProduct` Mutation

`createProduct` is the endpoint for adding a new product to the system.

### Required Input Fields
- product_name 
- price 
- image 
- day_of_week 

### Possible outputfields
- id
- product_name 
- price 
- image 
- day_of_week 

### Example Body 

```json
{
  "query": "mutation { createProduct(product: { product_name: \"Brood\", price: 3.5, image: \"brood.jpg\", day_of_week: \"monday\" }) { id product_name price image day_of_week } }"
}
```

## Body Content for `updateProduct` Mutation

`updateProduct` is the endpoint for updating an existing product in the system.

### Required inputfields
- id 

### Optional inputfields
- product_name 
- price 
- image 
- day_of_week 

### Possible outputfields
- id
- product_name 
- price 
- image 
- day_of_week 

### Example Body 

```json
{
  "query": "mutation { updateProduct(product: { id: 1, product_name: \"Updated Brood\", price: 4.0, image: \"updated-brood.jpg\", day_of_week: \"tuesday\" }) { id product_name price image day_of_week } }"
}
```

## Body Content for `deleteProduct` Mutation

`deleteProduct` is the endpoint for deleting an existing product in the system.

### Required inputfields
- id 

### Possible outputfields
- id
- product_name 
- price 
- image 
- day_of_week 

### Example Body 

```json
{
  "query": "mutation { deleteProduct(id: 1) { id product_name price image day_of_week } }"
}
```

## Body Content for `createSite` Mutation

`createSite` is the endpoint for adding a new site to the system.

### Required Input Fields
- name 

### Possible outputfields
- id
- name

### Example Body 

```json
{
  "query": "mutation { createSite(site: {name: \"My New azertgSite\"}) { id name } }"
}
```

## Body Content for `deleteSite` Mutation

`deleteSite` is the endpoint for deleting a site from the system.

### Required Input Fields
- id 

### Possible outputfields
- id
- name

### Example Body 

```json
{
  "query": "mutation { deleteSite(id: \"1\") { id name }}"
}
```

## Body Content for `updateSite` Mutation

`updateSite` is the endpoint for updating the name of an existing site in the system.

### Required Input Fields
- id 
- name 

### Possible Output Fields
- id
- name

### Example Body

```json
{
  "query": "mutation { updateSite(id: 1, name: \"Updated Site Name\") { id name } }"
}
```

## Body Content for `createEmployee` Mutation

`createEmployee` is the endpoint for adding a new employee to the system.

**NOTE** the password needs to follow these rules:
- minimum length of 8 characters
- maximum length of 64 characters
- include a special character
- include an upper case character
- include a lower case character
- include a number

### Required Input Fields
- first_name
- last_name
- password
- is_admin
- image
- active
- difficulty

### Possible outputfields
- id
- first_name
- last_name
- is_admin
- image
- active
- difficulty

### Example Body 

```json
{
  "query": "mutation { createEmployee(employee: { first_name: \"o\", last_name: \"o\", password: \"password123\", is_admin: true,     image: \"https://example.com/image.jpg\", active: true, difficulty: false }) { id first_name last_name is_admin image active difficulty } }"
}
```

## Body Content for `deleteEmployee` Mutation

`deleteEmployee` is the endpoint for deleting an employee from the system.

### Required Input Fields
- id
### Possible outputfields
- id
- first_name
- last_name
- is_admin
- image
- active
- difficulty

### Example Body 

```json
{
  "query": "mutation { deleteEmployee(id: \"1\") { id first_name last_name is_admin image active difficulty } }"
} 
```

## Body Content for `updateEmployee` Mutation

`updateEmployee` is the endpoint for updating an existing employees active and difficulty status.

### Required Input Fields
- id
- active
- difficulty

### Possible outputfields
- id
- first_name
- last_name
- is_admin
- image
- active
- difficulty

### Example Body 

```json
{
  "query": "mutation { updateEmployee(employee: { id: \"1\", active: true, difficulty: false }) { id first_name last_name is_admin image active difficulty } }"
}
```

## Body Content for `createOrdersByDefaultOrders` Mutation

`createOrdersByDefaultOrders` is the endpoint for creating the orders from default orders for the coming week.

### Possible outputfields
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
  "query": "mutation { createOrdersByDefaultOrders{id price paid completed order_date payment_type people { id first_name last_name } site { id name } products { id amount product_name } } }}"
}
```

## Body Content for `createOrder` Mutation

`createOrder` is the endpoint for adding a new order to the system.

### Required Input Fields
- price
- paid
- completed
- payment_type
- order_date
- first_name and last_name or site_id
- employee_id
- products
  - id
  - amount

### Possible outputfields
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
  "query": "mutation { createOrder(order: { price: 150.5, paid: true, completed: false, payment_type: \"cash\", order_date: \"2025-01-21\", first_name: \"jommeke\", last_name: \"de strip\", employee_id: \"3\", products: [ { id: \"10\", amount: 2 }, { id: \"20\", amount: 1 } ] }) { id price paid completed order_date payment_type people { id first_name last_name } site { id name } products { id amount product_name } } }"
}
```

## Body Content for `deleteOrder` Mutation

`deleteOrder` is the endpoint for deleting an order.

### Required Input Fields
- id

### Possible outputfields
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
  "query": "mutation { deleteOrder(id: 1) { id price paid completed order_date payment_type people { id first_name last_name } site { id name } products { id amount product_name } }"
}
```

## Body Content for `updateOrderCompleted` Mutation

`updateOrderCompleted` is the endpoint for updating the completed status of an order in the system.

### Required inputfields
- id 
- employee_id

### Possible inputfields
- payment_type as 'cash' | 'payconiq' | 'bancontact'

### Possible outputfields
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
  "query": "mutation { updateOrderCompleted(orderCompletedUpdate: {id: 1, payment_type: \"cash\",employee_id:1}) { id price paid completed order_placed_date order_date order_handled_date payment_type people { id first_name last_name } employees_created_order { people_id is_admin image active difficulty } employees_handled_order { people_id is_admin image active difficulty } site { id name } products { id product_name price image day_of_week amount} } }}"
}
```
## Body Content for `createDefaultOrder` Mutation

`createDefaultOrder` is the endpoint for adding a new default order to the system.

### Required Input Fields
- site_id
- day_of_week
- products
  - id
  - amount

### Possible outputfields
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
  "query": "mutation { createDefaultOrder(defaultOrder: {site_id:1, day_of_week: \"wednesday\", products: [{id: 1, amount: 2}]}) { id site_id day_of_week products{id amount product_name price image day_of_week }} }"
}
```
## Body Content for `updateDefaultOrder` Mutation

`updateDefaultOrder` is the endpoint for updating default order from the system.

### Required inputfields
- id 

### Possible inputfields
- products
  - id
  - amount

### Possible outputfields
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
  "query": "mutation { updateDefaultOrder(defaultOrder: {id: 2, products: [{id: 1, amount: 3}, {id: 2, amount: 5},{id: 3, amount: 15}]}) { id day_of_week products { id product_name price amount image day_of_week } } }"
}
```