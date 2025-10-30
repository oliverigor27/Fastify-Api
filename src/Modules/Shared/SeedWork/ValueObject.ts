export abstract class ValueObject<T = any>
{
    public equals(vo?: ValueObject<T>): boolean
    {
        if(vo === null || vo === undefined) return false;
        if(vo.constructor !== this.constructor) return false;

        const thisProps = this.getEqualityComponents();
        const otherProps = vo.getEqualityComponents();
    
        if (thisProps.length !== otherProps.length) return false;
        return thisProps.every((value, index) => {
          const otherValue = otherProps[index];
          if (value instanceof ValueObject && otherValue instanceof ValueObject) {
            return value.equals(otherValue);
          }
          return value === otherValue;
        });
    }

    protected abstract getEqualityComponents() : any[];

    public getHashCode(): number {
        return this.getEqualityComponents()
          .map((x) => (x !== null && x !== undefined ? this.hashCode(x) : 0))
          .reduce((prev, curr) => prev ^ curr, 0);
      }
    
      private hashCode(obj: any): number {
        if (typeof obj === "number") return obj;
        if (typeof obj === "string") {
          let hash = 0;
          for (let i = 0; i < obj.length; i++) {
            hash = (hash << 5) - hash + obj.charCodeAt(i);
            hash |= 0;
          }
          return hash;
        }
        if (obj instanceof ValueObject) return obj.getHashCode();
        return 0;
      }
}
